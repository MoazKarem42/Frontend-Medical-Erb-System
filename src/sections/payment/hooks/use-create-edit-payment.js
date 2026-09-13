import * as Yup from 'yup';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { useForm, useWatch } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import PaymentApiEndpoints from 'src/services/payment/api';
import { useGetAllInvoices } from 'src/services/invoice/queries';
import { useGetAllPatients } from 'src/services/patient/queries';

export default function useCreateEditPayment({ handleClose, data, open }) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(false);

  // Queries for dynamic selectors
  const { data: invoicesResponse } = useGetAllInvoices(i18next.language, Boolean(open), {
    limit: 10,
  });
  const { data: patientsResponse } = useGetAllPatients(i18next.language, Boolean(open), {
    limit: 10,
  });

  const rawInvoicesList = useMemo(
    () => invoicesResponse?.data?.data || invoicesResponse?.data || [],
    [invoicesResponse]
  );

  const rawPatientsList = useMemo(
    () => patientsResponse?.data?.data || patientsResponse?.data || [],
    [patientsResponse]
  );

  const invoiceOptions = useMemo(() => {
    if (!Array.isArray(rawInvoicesList)) return [];
    return rawInvoicesList.map((inv) => ({
      value: inv._id || inv.id,
      label: `${inv.invoiceNumber || 'INV'} - Total: ${inv.total ?? '-'} (Due: ${inv.remainingAmount ?? 0} EGP)`,
    }));
  }, [rawInvoicesList]);

  const patientOptions = useMemo(() => {
    if (!Array.isArray(rawPatientsList)) return [];
    return rawPatientsList.map((p) => ({
      value: p._id || p.id,
      label: `${p.name || '-'}${p.phone ? ` (${p.phone})` : ''}`,
    }));
  }, [rawPatientsList]);

  const paymentMethodOptions = useMemo(
    () => [
      { value: 'cash', label: t('payments.methods.cash') || 'Cash' },
      { value: 'card', label: t('payments.methods.card') || 'Credit/Debit Card' },
      { value: 'bank_transfer', label: t('payments.methods.bank_transfer') || 'Bank Transfer' },
      { value: 'online', label: t('payments.methods.online') || 'Online Payment' },
    ],
    [t]
  );

  const defaultValues = useMemo(() => {
    if (!data) {
      return {
        invoice: '',
        patient: '',
        amount: '',
        paymentMethod: 'cash',
        paymentDate: new Date().toISOString().split('T')[0],
        notes: '',
      };
    }

    const invoiceVal =
      typeof data.invoice === 'object' && data.invoice !== null
        ? data.invoice._id || data.invoice.id
        : data.invoice || '';

    const patientVal =
      typeof data.patient === 'object' && data.patient !== null
        ? data.patient._id || data.patient.id
        : data.patient || '';

    const dateVal = data.paymentDate
      ? new Date(data.paymentDate).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0];

    return {
      invoice: invoiceVal,
      patient: patientVal,
      amount: data.amount ?? '',
      paymentMethod: data.paymentMethod || 'cash',
      paymentDate: dateVal,
      notes: data.notes || '',
    };
  }, [data]);

  const PaymentSchema = useMemo(
    () =>
      Yup.object().shape({
        invoice: Yup.string().required(
          t('payments.form.validation.invoice_required') || 'Invoice is required'
        ),
        patient: Yup.string().required(
          t('payments.form.validation.patient_required') || 'Patient is required'
        ),
        amount: Yup.number()
          .typeError(t('payments.form.validation.amount_number') || 'Amount must be a number')
          .required(t('payments.form.validation.amount_required') || 'Amount is required')
          .min(1, t('payments.form.validation.amount_min') || 'Amount must be at least 1'),
        paymentMethod: Yup.string().default('cash'),
        paymentDate: Yup.mixed(),
        notes: Yup.string(),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(PaymentSchema),
    defaultValues,
  });

  const {
    reset,
    setValue,
    handleSubmit,
    control,
    formState: { errors },
  } = methods;

  useEffect(() => {
    reset(defaultValues);
  }, [data, defaultValues, reset]);

  const watchInvoice = useWatch({ control, name: 'invoice' });
  const watchPatient = useWatch({ control, name: 'patient' });

  // Selected invoice helper object
  const selectedInvoice = useMemo(() => {
    if (!watchInvoice || !Array.isArray(rawInvoicesList)) return null;
    return rawInvoicesList.find((inv) => (inv._id || inv.id) === watchInvoice) || null;
  }, [watchInvoice, rawInvoicesList]);

  // Auto-fill patient from selected invoice if not already filled or if matching
  useEffect(() => {
    if (selectedInvoice && selectedInvoice.patient) {
      const patientId =
        typeof selectedInvoice.patient === 'object'
          ? selectedInvoice.patient._id || selectedInvoice.patient.id
          : selectedInvoice.patient;

      if (patientId && (!watchPatient || !data)) {
        setValue('patient', patientId);
      }
    }
  }, [selectedInvoice, watchPatient, data, setValue]);

  const onSubmit = handleSubmit(async (formValues) => {
    try {
      setLoading(true);

      const payload = {
        invoice: formValues.invoice,
        patient: formValues.patient,
        amount: Number(formValues.amount),
        paymentMethod: formValues.paymentMethod || 'cash',
        notes: formValues.notes || '',
      };

      if (formValues.paymentDate) {
        payload.paymentDate = new Date(formValues.paymentDate).toISOString();
      }

      if (data && (data._id || data.id)) {
        await PaymentApiEndpoints.editPayment({
          _id: data._id || data.id,
          ...payload,
        });
        enqueueSnackbar(
          t('payments.toast.payment_updated_toast') || 'Payment updated successfully'
        );
      } else {
        await PaymentApiEndpoints.createPayment(payload);
        enqueueSnackbar(
          t('payments.toast.payment_created_toast') || 'Payment recorded successfully'
        );
      }

      // Synchronize caches across payments and invoices
      queryClient.invalidateQueries({ queryKey: ['all-payments'] });
      queryClient.invalidateQueries({ queryKey: ['payment-details'] });
      queryClient.invalidateQueries({ queryKey: ['all-invoices'] });
      queryClient.invalidateQueries({ queryKey: ['invoice-details'] });

      handleClose();
    } catch (error) {
      const errorMsg =
        error?.response?.data?.message ||
        error?.message ||
        t('common.toast_err') ||
        'Something went wrong';
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  });

  return {
    t,
    loading,
    methods,
    control,
    errors,
    invoiceOptions,
    patientOptions,
    paymentMethodOptions,
    selectedInvoice,
    onSubmit,
  };
}
