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

export function usePrescriptionFilterPopup({ data, onFiltersChange, handleClearFilters, handleClose, open }) {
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

  const methods = useForm({
    defaultValues: {
      branch: data?.branch || '',
      doctor: data?.doctor || '',
      patient: data?.patient || '',
      date: data?.date || data?.prescriptionDate ? dayjs(data.date || data.prescriptionDate).toDate() : null,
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
      date: data?.date || data?.prescriptionDate ? dayjs(data.date || data.prescriptionDate).toDate() : null,
    });
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const formattedFilters = {};
    if (formValues.branch) formattedFilters.branch = formValues.branch;
    if (formValues.doctor) formattedFilters.doctor = formValues.doctor;
    if (formValues.patient) formattedFilters.patient = formValues.patient;
    if (formValues.date) {
      formattedFilters.date = formatDateToISO(formValues.date);
    }

    onFiltersChange(formattedFilters);
    handleClose();
  });

  const handleClearAllClick = () => {
    handleClearFilters();
    reset({
      branch: '',
      doctor: '',
      patient: '',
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
    onSubmit,
    handleClearAllClick,
  };
}
