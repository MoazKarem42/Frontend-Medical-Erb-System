import i18next from 'i18next';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllInvoices } from 'src/services/invoice/queries';
import { useGetAllPatients } from 'src/services/patient/queries';

export function usePaymentFilterPopup({ data, onFiltersChange, handleClearFilters, handleClose, open }) {
  const { t } = useTranslate();
  const [loading] = useState(false);

  const { data: invoicesResponse } = useGetAllInvoices(i18next.language, Boolean(open), {
    limit: 100,
  });

  const { data: patientsResponse } = useGetAllPatients(i18next.language, Boolean(open), {
    limit: 100,
  });

  const invoiceOptions = useMemo(() => {
    const list = invoicesResponse?.data?.data || invoicesResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((inv) => ({
      value: inv._id || inv.id,
      label: `${inv.invoiceNumber || 'INV'} - ${inv.patient?.name || ''}`,
    }));
  }, [invoicesResponse]);

  const patientOptions = useMemo(() => {
    const list = patientsResponse?.data?.data || patientsResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((p) => ({
      value: p._id || p.id,
      label: `${p.name || '-'}${p.phone ? ` (${p.phone})` : ''}`,
    }));
  }, [patientsResponse]);

  const paymentMethodOptions = useMemo(
    () => [
      { value: '', label: t('payments.methods.all') || 'All Methods' },
      { value: 'cash', label: t('payments.methods.cash') || 'Cash' },
      { value: 'card', label: t('payments.methods.card') || 'Credit/Debit Card' },
      { value: 'bank_transfer', label: t('payments.methods.bank_transfer') || 'Bank Transfer' },
      { value: 'online', label: t('payments.methods.online') || 'Online Payment' },
    ],
    [t]
  );

  const methods = useForm({
    defaultValues: {
      invoice: data?.invoice || '',
      patient: data?.patient || '',
      paymentMethod: data?.paymentMethod || '',
      startDate: data?.startDate || '',
      endDate: data?.endDate || '',
    },
  });

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = methods;

  useEffect(() => {
    reset({
      invoice: data?.invoice || '',
      patient: data?.patient || '',
      paymentMethod: data?.paymentMethod || '',
      startDate: data?.startDate || '',
      endDate: data?.endDate || '',
    });
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const formattedFilters = {};
    if (formValues.invoice) formattedFilters.invoice = formValues.invoice;
    if (formValues.patient) formattedFilters.patient = formValues.patient;
    if (formValues.paymentMethod) formattedFilters.paymentMethod = formValues.paymentMethod;

    if (formValues.startDate) {
      formattedFilters.startDate =
        typeof formValues.startDate === 'string'
          ? formValues.startDate
          : new Date(formValues.startDate).toISOString().split('T')[0];
    }
    if (formValues.endDate) {
      formattedFilters.endDate =
        typeof formValues.endDate === 'string'
          ? formValues.endDate
          : new Date(formValues.endDate).toISOString().split('T')[0];
    }

    onFiltersChange(formattedFilters);
    handleClose();
  });

  const handleClearAllClick = () => {
    handleClearFilters();
    reset({
      invoice: '',
      patient: '',
      paymentMethod: '',
      startDate: '',
      endDate: '',
    });
    handleClose();
  };

  return {
    t,
    loading,
    methods,
    control,
    errors,
    invoiceOptions,
    patientOptions,
    paymentMethodOptions,
    onSubmit,
    handleClearAllClick,
  };
}
