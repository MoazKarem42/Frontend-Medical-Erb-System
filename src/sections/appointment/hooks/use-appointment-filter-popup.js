import dayjs from 'dayjs';
import i18next from 'i18next';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllDoctors } from 'src/services/doctor/queries';
import { useGetAllBranches } from 'src/services/branch/queries';
import { useGetAllPatients } from 'src/services/patient/queries';

const formatDateToISO = (date) => {
  if (!date) return '';
  if (dayjs(date).isValid()) {
    return dayjs(date).format('YYYY-MM-DD');
  }
  return '';
};

export function useAppointmentFilterPopup({ data, onFiltersChange, handleClearFilters, handleClose, open }) {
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

  const branchOptions = useMemo(() => {
    if (!branchesResponse?.data || !Array.isArray(branchesResponse.data)) return [];
    return branchesResponse.data.map((b) => ({
      value: b._id || b.id,
      label: b.name,
    }));
  }, [branchesResponse]);

  const doctorOptions = useMemo(() => {
    if (!doctorsResponse?.data || !Array.isArray(doctorsResponse.data)) return [];
    return doctorsResponse.data.map((doc) => ({
      value: doc._id || doc.id,
      label: doc.name + (doc.specialty ? ` (${doc.specialty})` : ''),
    }));
  }, [doctorsResponse]);

  const patientOptions = useMemo(() => {
    if (!patientsResponse?.data || !Array.isArray(patientsResponse.data)) return [];
    return patientsResponse.data.map((p) => ({
      value: p._id || p.id,
      label: p.name,
    }));
  }, [patientsResponse]);

  const typeOptions = useMemo(
    () => [
      { value: 'consultation', label: t('appointments.type.consultation') || 'Consultation' },
      { value: 'follow_up', label: t('appointments.type.follow_up') || 'Follow-Up' },
      { value: 'treatment', label: t('appointments.type.treatment') || 'Treatment' },
      { value: 'procedure', label: t('appointments.type.procedure') || 'Procedure' },
      { value: 'emergency', label: t('appointments.type.emergency') || 'Emergency' },
      { value: 'other', label: t('appointments.type.other') || 'Other' },
    ],
    [t]
  );

  const statusOptions = useMemo(
    () => [
      { value: 'scheduled', label: t('appointments.status.scheduled') || 'Scheduled' },
      { value: 'confirmed', label: t('appointments.status.confirmed') || 'Confirmed' },
      { value: 'checked_in', label: t('appointments.status.checked_in') || 'Checked In' },
      { value: 'in_progress', label: t('appointments.status.in_progress') || 'In Progress' },
      { value: 'completed', label: t('appointments.status.completed') || 'Completed' },
      { value: 'cancelled', label: t('appointments.status.cancelled') || 'Cancelled' },
      { value: 'no_show', label: t('appointments.status.no_show') || 'No Show' },
    ],
    [t]
  );

  const methods = useForm({
    defaultValues: {
      branch: data?.branch || '',
      doctor: data?.doctor || '',
      patient: data?.patient || '',
      status: data?.status || '',
      type: data?.type || '',
      date: data?.date ? dayjs(data.date).toDate() : null,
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
      status: data?.status || '',
      type: data?.type || '',
      date: data?.date ? dayjs(data.date).toDate() : null,
    });
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const formattedFilters = {};
    if (formValues.branch) formattedFilters.branch = formValues.branch;
    if (formValues.doctor) formattedFilters.doctor = formValues.doctor;
    if (formValues.patient) formattedFilters.patient = formValues.patient;
    if (formValues.status) formattedFilters.status = formValues.status;
    if (formValues.type) formattedFilters.type = formValues.type;
    if (formValues.date) formattedFilters.date = formatDateToISO(formValues.date);

    onFiltersChange(formattedFilters);
    handleClose();
  });

  const handleClearAllClick = () => {
    handleClearFilters();
    reset({
      branch: '',
      doctor: '',
      patient: '',
      status: '',
      type: '',
      date: null,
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
    statusOptions,
    typeOptions,
    onSubmit,
    handleClearAllClick,
  };
}
