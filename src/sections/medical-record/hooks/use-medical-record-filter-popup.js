import dayjs from 'dayjs';
import i18next from 'i18next';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect, useCallback } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllClinics } from 'src/services/clinic/queries';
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

export function useMedicalRecordFilterPopup({ data, onFiltersChange, handleClearFilters, handleClose, open }) {
  const { t } = useTranslate();
  const [loading] = useState(false);

  const { data: clinicsResponse } = useGetAllClinics(i18next.language, Boolean(open), { limit: 100 });
  const { data: branchesResponse } = useGetAllBranches(i18next.language, Boolean(open), { limit: 100 });
  const { data: doctorsResponse } = useGetAllDoctors(i18next.language, Boolean(open), { limit: 100 });
  const { data: patientsResponse } = useGetAllPatients(i18next.language, Boolean(open), { limit: 100 });

  const clinicOptions = useMemo(() => {
    if (!clinicsResponse?.data || !Array.isArray(clinicsResponse.data)) return [];
    return clinicsResponse.data.map((c) => ({
      value: c._id || c.id,
      label: c.name,
    }));
  }, [clinicsResponse]);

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

  const isPrintedOptions = useMemo(
    () => [
      { value: '', label: t('medical_records.filter_popup.fields.is_printed.all') || 'All' },
      { value: 'true', label: t('medical_records.filter_popup.fields.is_printed.printed') || 'Printed' },
      { value: 'false', label: t('medical_records.filter_popup.fields.is_printed.not_printed') || 'Not Printed' },
    ],
    [t]
  );

  const scopeOptions = useMemo(
    () => [
      { value: 'active_only', label: t('medical_records.filter_popup.fields.scope.active_only') || 'Active Only' },
      { value: 'all_records', label: t('medical_records.filter_popup.fields.scope.all_records') || 'All (Include Deleted)' },
      { value: 'deleted_only', label: t('medical_records.filter_popup.fields.scope.deleted_only') || 'Deleted Only' },
    ],
    [t]
  );

  const determineInitialScope = useCallback(() => {
    if (data?.deletedOnly === 'true') return 'deleted_only';
    if (data?.includeDeleted === 'true') return 'all_records';
    return 'active_only';
  }, [data?.deletedOnly, data?.includeDeleted]);

  const methods = useForm({
    defaultValues: {
      clinic: data?.clinic || '',
      branch: data?.branch || '',
      doctor: data?.doctor || '',
      patient: data?.patient || '',
      isPrinted: data?.isPrinted || '',
      scope: determineInitialScope(),
      date: data?.date || data?.visitDate ? dayjs(data.date || data.visitDate).toDate() : null,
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
      clinic: data?.clinic || '',
      branch: data?.branch || '',
      doctor: data?.doctor || '',
      patient: data?.patient || '',
      isPrinted: data?.isPrinted || '',
      scope: determineInitialScope(),
      date: data?.date || data?.visitDate ? dayjs(data.date || data.visitDate).toDate() : null,
    });
  }, [data, reset, determineInitialScope]);

  const onSubmit = handleSubmit((formValues) => {
    const formattedFilters = {};
    if (formValues.clinic) formattedFilters.clinic = formValues.clinic;
    if (formValues.branch) formattedFilters.branch = formValues.branch;
    if (formValues.doctor) formattedFilters.doctor = formValues.doctor;
    if (formValues.patient) formattedFilters.patient = formValues.patient;
    if (formValues.isPrinted) formattedFilters.isPrinted = formValues.isPrinted;
    if (formValues.date) formattedFilters.date = formatDateToISO(formValues.date);

    if (formValues.scope === 'deleted_only') {
      formattedFilters.deletedOnly = 'true';
    } else if (formValues.scope === 'all_records') {
      formattedFilters.includeDeleted = 'true';
    }

    onFiltersChange(formattedFilters);
    handleClose();
  });

  const handleClearAllClick = () => {
    handleClearFilters();
    reset({
      clinic: '',
      branch: '',
      doctor: '',
      patient: '',
      isPrinted: '',
      scope: 'active_only',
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
    clinicOptions,
    branchOptions,
    doctorOptions,
    patientOptions,
    isPrintedOptions,
    scopeOptions,
    onSubmit,
    handleClearAllClick,
  };
}
