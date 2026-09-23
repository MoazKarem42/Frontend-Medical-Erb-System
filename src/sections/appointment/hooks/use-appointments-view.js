import { useState, useMemo } from 'react';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';

import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import AppointmentApiEndpoints from 'src/services/appointment/api';
import { useGetConfirmedAppointments } from 'src/services/appointment/queries';

export function useAppointmentsView(appointmentData = null) {
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslate();
  const { view, setView } = useViewMode('list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 1000);

  const [filters, setFilters] = useState({
    branch: '',
    doctor: '',
    patient: '',
    status: '',
    type: '',
    date: '',
  });

  const [sort, setSort] = useState({
    by: '',
    dir: 'asc',
  });

  const [modal, setModal] = useState({
    type: appointmentData ? 'details' : null, // 'create' | 'edit' | 'details' | 'filter'
    data: appointmentData || null,
  });

  const [confirm, setConfirm] = useState({
    type: null, // 'delete'
    data: null,
  });

  const [loading, setLoading] = useState(false);

  // Confirmed appointments for quick medical record creation
  const confirmedAppointmentsQuery = useGetConfirmedAppointments(i18next.language, true);
  const confirmedAppointments = useMemo(() => {
    const raw =
      confirmedAppointmentsQuery?.data?.data?.data ||
      confirmedAppointmentsQuery?.data?.data ||
      confirmedAppointmentsQuery?.data ||
      [];
    if (!Array.isArray(raw)) return [];
    return raw.filter((item) => item?.status === 'confirmed');
  }, [confirmedAppointmentsQuery?.data]);

  const hasConfirmedAppointments = confirmedAppointments.length > 0;

  // ---------------- handlers ----------------
  const openModal = (type, data = null) => setModal({ type, data });

  const closeModal = () => setModal({ type: null, data: null });

  const openConfirm = (type, data) => setConfirm({ type, data });

  const closeConfirm = () => setConfirm({ type: null, data: null });

  const updateFilters = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      branch: '',
      doctor: '',
      patient: '',
      status: '',
      type: '',
      date: '',
    });
  };

  // ---------------- actions ----------------
  const deleteAppointmentHandler = async () => {
    try {
      setLoading(true);
      const appointmentId = confirm.data._id || confirm.data.id;
      await AppointmentApiEndpoints.deleteAppointment({ _id: appointmentId });
      enqueueSnackbar(t('appointments.toast.appointment_cancelled_toast'));
      queryClient.invalidateQueries({ queryKey: ['all-appointments'] });
      queryClient.invalidateQueries({ queryKey: ['appointment-summary'] });
      closeConfirm();
    } catch (e) {
      const errorMsg = e?.response?.data?.message || t('common.toast_err');
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return {
    // state
    view,
    searchValue,
    debouncedSearchValue,
    sort,
    modal,
    confirm,
    loading,
    filters,
    haveAddAppointmentAccess: true,
    hasConfirmedAppointments,
    confirmedAppointments,
    confirmedAppointmentsCount: confirmedAppointments.length,

    // setters
    setView,
    setSearchValue,
    setSort,

    // helpers
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    updateFilters,
    handleClearFilters,

    // actions
    deleteAppointmentHandler,
  };
}
