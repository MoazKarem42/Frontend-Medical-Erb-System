import i18next from 'i18next';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllDoctors } from 'src/services/doctor/queries';
import { useGetAllBranches } from 'src/services/branch/queries';
import { useGetAllPatients } from 'src/services/patient/queries';
import { useGetAllServices } from 'src/services/service/queries';

export function useInvoiceFilterPopup({ data, onFiltersChange, handleClearFilters, handleClose, open }) {
  const { t } = useTranslate();
  const [loading] = useState(false);

  const { data: branchesResponse } = useGetAllBranches(i18next.language, Boolean(open), {
    limit: 100,
  });

  const { data: doctorsResponse } = useGetAllDoctors(i18next.language, Boolean(open), {
    limit: 100,
  });

  const { data: patientsResponse } = useGetAllPatients(i18next.language, Boolean(open), {
    limit: 100,
  });

  const { data: servicesResponse } = useGetAllServices(i18next.language, Boolean(open), {
    limit: 100,
  });

  const branchOptions = useMemo(() => {
    const list = branchesResponse?.data?.data || branchesResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((b) => ({
      value: b._id || b.id,
      label: b.name || b.title || '-',
    }));
  }, [branchesResponse]);

  const doctorOptions = useMemo(() => {
    const list = doctorsResponse?.data?.data || doctorsResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((doc) => ({
      value: doc._id || doc.id,
      label: `${doc.name || '-'}${doc.specialty ? ` (${doc.specialty})` : ''}`,
    }));
  }, [doctorsResponse]);

  const patientOptions = useMemo(() => {
    const list = patientsResponse?.data?.data || patientsResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((p) => ({
      value: p._id || p.id,
      label: `${p.name || '-'}${p.phone ? ` (${p.phone})` : ''}`,
    }));
  }, [patientsResponse]);

  const serviceOptions = useMemo(() => {
    const list = servicesResponse?.data?.data || servicesResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((s) => ({
      value: s._id || s.id,
      label: `${s.name || '-'}${s.price !== undefined ? ` - ${s.price} EGP` : ''}`,
    }));
  }, [servicesResponse]);

  const statusOptions = useMemo(
    () => [
      { value: '', label: t('invoices.status.all') || 'All Statuses' },
      { value: 'unpaid', label: t('invoices.status.unpaid') || 'Unpaid' },
      { value: 'partially_paid', label: t('invoices.status.partially_paid') || 'Partially Paid' },
      { value: 'paid', label: t('invoices.status.paid') || 'Paid' },
    ],
    [t]
  );

  const methods = useForm({
    defaultValues: {
      branch: data?.branch || '',
      doctor: data?.doctor || '',
      patient: data?.patient || '',
      service: data?.service || '',
      status: data?.status || '',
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
      branch: data?.branch || '',
      doctor: data?.doctor || '',
      patient: data?.patient || '',
      service: data?.service || '',
      status: data?.status || '',
    });
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const formattedFilters = {};
    if (formValues.branch) formattedFilters.branch = formValues.branch;
    if (formValues.doctor) formattedFilters.doctor = formValues.doctor;
    if (formValues.patient) formattedFilters.patient = formValues.patient;
    if (formValues.service) formattedFilters.service = formValues.service;
    if (formValues.status) formattedFilters.status = formValues.status;

    onFiltersChange(formattedFilters);
    handleClose();
  });

  const handleClearAllClick = () => {
    handleClearFilters();
    reset({
      branch: '',
      doctor: '',
      patient: '',
      service: '',
      status: '',
    });
    handleClose();
  };

  return {
    t,
    loading,
    methods,
    control,
    errors,
    branchOptions,
    doctorOptions,
    patientOptions,
    serviceOptions,
    statusOptions,
    onSubmit,
    handleClearAllClick,
  };
}
