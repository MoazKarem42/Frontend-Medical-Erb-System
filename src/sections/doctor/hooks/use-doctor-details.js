import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { useMemo, useState, useCallback } from 'react';

import { useTranslate } from 'src/locales';
import { queryClient } from 'src/utils/react-query';
import { useGetDoctorById } from 'src/services/doctor/queries';

// ----------------------------------------------------------------------

export function useDoctorDetails(id) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();

  // Active Tab: 0 = Assigned Patients
  const [currentTab, setCurrentTab] = useState(0);

  // Edit Doctor Modal state
  const [openEditDoctor, setOpenEditDoctor] = useState(false);

  // Fetch Doctor Data
  const {
    isLoading: isLoadingDoctor,
    data: doctorResponse,
    error: doctorError,
  } = useGetDoctorById(i18next.language, id, Boolean(id));

  const doctor = useMemo(() => {
    if (!doctorResponse) return null;
    return doctorResponse?.data || doctorResponse;
  }, [doctorResponse]);

  const branchName = useMemo(() => {
    if (!doctor) return '-';
    return typeof doctor.branch === 'object' && doctor.branch !== null
      ? doctor.branch.name
      : doctor.branch || '-';
  }, [doctor]);

  const workingHours = useMemo(() => {
    if (!doctor) return '-';
    if (doctor.workStartTime && doctor.workEndTime) {
      return `${doctor.workStartTime} - ${doctor.workEndTime}`;
    }
    return doctor.workStartTime || doctor.workEndTime || '-';
  }, [doctor]);

  const formatDate = useCallback((dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString();
  }, []);

  const formatDateTime = useCallback((dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  }, []);

  const handleDoctorUpdated = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['doctor-details', i18next.language, id] });
    queryClient.invalidateQueries({ queryKey: ['all-doctors'] });
  }, [id]);

  return {
    t,
    doctor,
    isLoadingDoctor,
    doctorError,
    branchName,
    workingHours,
    formatDate,
    formatDateTime,
    currentTab,
    setCurrentTab,
    openEditDoctor,
    setOpenEditDoctor,
    handleDoctorUpdated,
  };
}
