// React
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

// Third-party
import { useSnackbar } from 'notistack';

// Services
import { queryClient } from '@/utils/react-query';
import AppointmentsApiEndpoints from '@/services/appointments/api';

// Hooks
import { useDebounce } from '@/hooks/use-debounce';
import { usePermission } from '@/hooks/use-permission';

// Constants
import { permissions } from '@/constants/permissions';
import { useTranslate } from '@/locales';

export function useAppointmentsView() {
  const {t} = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const { haveAccess } = usePermission();
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [view, setView] = useState(searchParams?.get('view') || 'list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 1000);

  const [sort, setSort] = useState({
    by: '',
    dir: 'asc',
  });

  const [modal, setModal] = useState({
    type: null,
    data: null,
  });

  const [confirm, setConfirm] = useState({
    type: null,
    data: null,
  });

  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    lead_id: searchParams.get('lead_id') || '',
    assignee_id: searchParams.get('assignee_id') || '',
    branch_id: searchParams.get('branch_id') || '',
    date: searchParams.get('date') || '',
    status: searchParams.get('status') || '',
  });

  useEffect(() => {
    setFilters({
      lead_id: searchParams.get('lead_id') || null,
      assignee_id: searchParams.get('assignee_id') || null,
      branch_id: searchParams.get('branch_id') || null,
      date: searchParams.get('date') || null,
      status: searchParams.get('status') || null,
    });
  }, [searchParams]);

  function updateFilters(newFilters) {
    setFilters(newFilters);

    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);

      newParams.delete('lead_id');
      newParams.delete('date');
      newParams.delete('assignee_id');
      newParams.delete('branch_id');
      newParams.delete('status');

      if (newFilters.lead_id) newParams.set('lead_id', newFilters.lead_id);
      if (newFilters.date) newParams.set('date', newFilters.date);
      if (newFilters.assignee_id) newParams.set('assignee_id', newFilters.assignee_id);
      if (newFilters.branch_id) newParams.set('branch_id', newFilters.branch_id);
      if (newFilters.status) newParams.set('status', newFilters.status);
      return newParams;
    });
  }

  function handleClearFilters() {
    setFilters({
      lead_id: '',
      date: '',
      assignee_id: '',
      branch_id: '',
      status: '',
    });

    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.delete('lead_id');
      newParams.delete('date');
      newParams.delete('assignee_id');
      newParams.delete('branch_id');
      newParams.delete('status');
      return newParams;
    });
  }

  const handleSortByChange = (e) => {
    setSortBy(e.target.value);
  };

  const handleSortDirChange = (e) => {
    setSortDir(e.target.value);
  };

  const openModal = (type, data = null) => setModal({ type, data });
  const closeModal = () => setModal({ type: null, data: null });

  const openConfirm = (type, data) => setConfirm({ type, data });
  const closeConfirm = () => setConfirm({ type: null, data: null });

  function handleCancelAppointment() {
    setLoading(true);

    AppointmentsApiEndpoints.cancelAppointment(`cancel-appointment-${confirm.data.id}`, {
      appointment_id: confirm?.data?.id,
    })
      .then(() => {
        enqueueSnackbar(t('appointments.toast.appointment_canceled_successfully'));
        closeConfirm();
        queryClient.invalidateQueries({ queryKey: ['all-appointments'] });
      })
      .catch((error) =>
        enqueueSnackbar(error?.response?.data?.error || t('common.toast_err'), {
          variant: 'error',
        })
      )
      .finally(() => {
        setLoading(false);
      });
  }

  function handleChangeStatus(row, value) {
    setLoading(true);
    AppointmentsApiEndpoints.updateAppointment(`update-appointment-${row.id}`, {
      appointment_id: row.id,
      status: value,
    })
      .then(() => {
        enqueueSnackbar(t('appointments.toast.appointment_updated_status'));
        queryClient.invalidateQueries({ queryKey: ['all-appointments'] });
      })
      .catch((error) =>
        enqueueSnackbar(error?.response?.data?.error || t('common.toast_err'), {
          variant: 'error',
        })
      )
      .finally(() => setLoading(false));
  }

  const canAddAppointment =
    haveAccess(permissions.appointments.add) &&
    haveAccess(permissions.appointments.reschedule) &&
    haveAccess(permissions.assignees.list) &&
    haveAccess(permissions.branches.view) &&
    (haveAccess(permissions.leads.viewGroup) ||
      haveAccess(permissions.leads.viewOrg) ||
      haveAccess(permissions.leads.viewOwn));

  const canViewAppointmentsList =
    haveAccess(permissions.appointments.viewOwn) ||
    haveAccess(permissions.appointments.viewOrg) ||
    haveAccess(permissions.appointments.viewGroup);

  return {
    view,
    searchValue,
    debouncedSearchValue,
    sort,
    modal,
    confirm,
    loading,
    filters,
    canAddAppointment,
    canViewAppointmentsList,
    setView,
    setSearchValue,
    setSort,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    updateFilters,
    handleClearFilters,
    handleCancelAppointment,
    handleChangeStatus,
    sortBy,
    sortDir,
    handleSortByChange,
    handleSortDirChange,
  };
}
