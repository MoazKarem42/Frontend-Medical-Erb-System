import * as Yup from 'yup';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { useForm, useWatch } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import InvoiceApiEndpoints from 'src/services/invoice/api';
import { useGetAllDoctors } from 'src/services/doctor/queries';
import { useGetAllBranches } from 'src/services/branch/queries';
import { useGetAllPatients } from 'src/services/patient/queries';
import { useGetAllServices } from 'src/services/service/queries';
import { useGetAllAppointments } from 'src/services/appointment/queries';

export default function useCreateEditInvoice({ handleClose, data, open }) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(false);

  // Queries for dynamic selectors
  const { data: patientsResponse } = useGetAllPatients(i18next.language, Boolean(open), {
    limit: 100,
  });
  const { data: doctorsResponse } = useGetAllDoctors(i18next.language, Boolean(open), {
    limit: 100,
  });
  const { data: branchesResponse } = useGetAllBranches(i18next.language, Boolean(open), {
    limit: 100,
  });
  const { data: servicesResponse } = useGetAllServices(i18next.language, Boolean(open), {
    limit: 100,
  });
  const { data: appointmentsResponse } = useGetAllAppointments(i18next.language, Boolean(open), {
    limit: 100,
  });

  const patientOptions = useMemo(() => {
    const list = patientsResponse?.data?.data || patientsResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((p) => ({
      value: p._id || p.id,
      label: `${p.name || '-'}${p.phone ? ` (${p.phone})` : ''}`,
    }));
  }, [patientsResponse]);

  const doctorOptions = useMemo(() => {
    const list = doctorsResponse?.data?.data || doctorsResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return [
      { value: '', label: t('invoices.form.doctor_placeholder') || 'None / Not specified' },
      ...list.map((doc) => ({
        value: doc._id || doc.id,
        label: `${doc.name || '-'}${doc.specialty ? ` (${doc.specialty})` : ''}`,
      })),
    ];
  }, [doctorsResponse, t]);

  const branchOptions = useMemo(() => {
    const list = branchesResponse?.data?.data || branchesResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((b) => ({
      value: b._id || b.id,
      label: b.name || b.title || '-',
    }));
  }, [branchesResponse]);

  const rawServicesList = useMemo(
    () => servicesResponse?.data?.data || servicesResponse?.data || [],
    [servicesResponse]
  );

  const serviceOptions = useMemo(() => {
    if (!Array.isArray(rawServicesList)) return [];
    return rawServicesList.map((s) => ({
      value: s._id || s.id,
      label: `${s.name || '-'}${s.price !== undefined ? ` - ${s.price} EGP` : ''}`,
    }));
  }, [rawServicesList]);

  const appointmentOptions = useMemo(() => {
    const list = appointmentsResponse?.data?.data || appointmentsResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return [
      { value: '', label: t('invoices.form.appointment_placeholder') || 'None / Not specified' },
      ...list.map((apt) => ({
        value: apt._id || apt.id,
        label: `#${(apt._id || apt.id).substring(0, 8)} - ${apt.patient?.name || apt.patientName || 'Appointment'}`,
      })),
    ];
  }, [appointmentsResponse, t]);

  const InvoiceSchema = useMemo(
    () =>
      Yup.object().shape({
        patient: Yup.string().required(
          t('invoices.form.validation.patient_required') || 'Patient is required'
        ),
        branch: Yup.string().required(
          t('invoices.form.validation.branch_required') || 'Branch is required'
        ),
        service: Yup.string().required(
          t('invoices.form.validation.service_required') || 'Service is required'
        ),
        doctor: Yup.string(),
        appointment: Yup.string(),
        price: Yup.number()
          .typeError(t('invoices.form.validation.price_number') || 'Price must be a valid number')
          .required(t('invoices.form.validation.price_required') || 'Price is required')
          .min(0, t('invoices.form.validation.price_min') || 'Price cannot be negative'),
        discount: Yup.number()
          .typeError(
            t('invoices.form.validation.discount_number') || 'Discount must be a valid number'
          )
          .min(0, t('invoices.form.validation.discount_min') || 'Discount cannot be negative'),
        paidAmount: Yup.number()
          .typeError(
            t('invoices.form.validation.paid_amount_number') || 'Paid amount must be a number'
          )
          .min(
            0,
            t('invoices.form.validation.paid_amount_min') || 'Paid amount cannot be negative'
          ),
        notes: Yup.string(),
      }),
    [t]
  );

  const defaultValues = useMemo(() => {
    if (!data) {
      return {
        patient: '',
        branch: '',
        doctor: '',
        appointment: '',
        service: '',
        price: 0,
        discount: 0,
        paidAmount: 0,
        notes: '',
      };
    }

    const patientVal =
      typeof data.patient === 'object' && data.patient !== null
        ? data.patient._id || data.patient.id
        : data.patient || '';

    const doctorVal =
      typeof data.doctor === 'object' && data.doctor !== null
        ? data.doctor._id || data.doctor.id
        : data.doctor || '';

    const branchVal =
      typeof data.branch === 'object' && data.branch !== null
        ? data.branch._id || data.branch.id
        : data.branch || '';

    const appointmentVal =
      typeof data.appointment === 'object' && data.appointment !== null
        ? data.appointment._id || data.appointment.id
        : data.appointment || '';

    const serviceVal =
      typeof data.service === 'object' && data.service !== null
        ? data.service._id || data.service.id
        : data.service || '';

    return {
      patient: patientVal,
      doctor: doctorVal,
      branch: branchVal,
      appointment: appointmentVal,
      service: serviceVal,
      price: typeof data.price === 'number' ? data.price : Number(data.price) || 0,
      discount: typeof data.discount === 'number' ? data.discount : Number(data.discount) || 0,
      paidAmount:
        typeof data.paidAmount === 'number' ? data.paidAmount : Number(data.paidAmount) || 0,
      notes: data.notes || '',
    };
  }, [data]);

  const methods = useForm({
    resolver: yupResolver(InvoiceSchema),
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

  // Reactive watches
  const watchService = useWatch({ control, name: 'service' });
  const watchPrice = useWatch({ control, name: 'price' });
  const watchDiscount = useWatch({ control, name: 'discount' });
  const watchPaidAmount = useWatch({ control, name: 'paidAmount' });

  // Auto-fill price when service selected (if price is 0 or unassigned)
  useEffect(() => {
    if (watchService && Array.isArray(rawServicesList)) {
      const foundService = rawServicesList.find((s) => (s._id || s.id) === watchService);
      if (foundService && foundService.price !== undefined) {
        if (!data || !data.price) {
          setValue('price', foundService.price);
        }
      }
    }
  }, [watchService, rawServicesList, data, setValue]);

  // Computed total and remaining amount
  const computedTotal = Math.max(0, (Number(watchPrice) || 0) - (Number(watchDiscount) || 0));
  const computedRemaining = Math.max(0, computedTotal - (Number(watchPaidAmount) || 0));

  const onSubmit = handleSubmit(async (formValues) => {
    try {
      setLoading(true);

      const payload = {
        patient: formValues.patient,
        branch: formValues.branch,
        service: formValues.service,
        price: Number(formValues.price),
        discount: Number(formValues.discount || 0),
        paidAmount: Number(formValues.paidAmount || 0),
        notes: formValues.notes || '',
        // invoiceNumber: Math.ceil(Math.random() * 999),
      };

      if (formValues.doctor) {
        payload.doctor = formValues.doctor;
      }
      if (formValues.appointment) {
        payload.appointment = formValues.appointment;
      }

      if (data && (data._id || data.id)) {
        await InvoiceApiEndpoints.editInvoice({
          _id: data._id || data.id,
          ...payload,
        });
        enqueueSnackbar(
          t('invoices.toast.invoice_updated_toast') || 'Invoice updated successfully'
        );
      } else {
        await InvoiceApiEndpoints.createInvoice(payload);
        enqueueSnackbar(
          t('invoices.toast.invoice_created_toast') || 'Invoice created successfully'
        );
      }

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
    patientOptions,
    doctorOptions,
    branchOptions,
    serviceOptions,
    appointmentOptions,
    computedTotal,
    computedRemaining,
    onSubmit,
  };
}
