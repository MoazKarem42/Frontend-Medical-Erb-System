import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { useMemo, useState, useCallback } from 'react';

import { useDebounce } from 'src/hooks/use-debounce';
import { queryClient } from 'src/utils/react-query';
import { useTranslate } from 'src/locales';

import ReminderApiEndpoints from 'src/services/reminder/api';
import { useGetAllDoctors } from 'src/services/doctor/queries';
import { useGetAllBranches } from 'src/services/branch/queries';
import { useGetAllReminders, useGetDueReminders } from 'src/services/reminder/queries';

// ----------------------------------------------------------------------

export function useRemindersView({ defaultDueOnly = false } = {}) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();

  const [dueOnly, setDueOnly] = useState(defaultDueOnly);
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 400);

  // Filters state
  const [filters, setFilters] = useState({
    type: '',
    status: '',
    branch: '',
    doctor: '',
    startDate: '',
    endDate: '',
  });

  // Modal state: type = 'create' | 'edit' | 'details' | 'whatsapp' | 'filter'
  const [modal, setModal] = useState({
    type: null,
    data: null,
  });

  // Confirm state: type = 'cancel' | 'delete'
  const [confirm, setConfirm] = useState({
    type: null,
    data: null,
  });

  const [loading, setLoading] = useState(false);

  // Query params
  const queryParams = useMemo(() => {
    const params = {
      limit: 200,
    };

    if (debouncedSearchValue.trim()) {
      params.search = debouncedSearchValue.trim();
    }

    if (filters.type) params.type = filters.type;
    if (filters.status) params.status = filters.status;
    if (filters.branch) params.branch = filters.branch;
    if (filters.doctor) params.doctor = filters.doctor;
    if (filters.startDate) params.startDate = filters.startDate;
    if (filters.endDate) params.endDate = filters.endDate;

    return params;
  }, [debouncedSearchValue, filters]);

  // Fetch reminders (all or due-only)
  const { data: allRemindersResponse, isLoading: isLoadingAll } = useGetAllReminders(
    i18next.language,
    !dueOnly,
    queryParams
  );

  const { data: dueRemindersResponse, isLoading: isLoadingDue } = useGetDueReminders(
    i18next.language,
    dueOnly,
    queryParams
  );

  const reminders = useMemo(() => {
    const response = dueOnly ? dueRemindersResponse : allRemindersResponse;
    const list = response?.data?.reminders || response?.data?.data || response?.data || [];
    return Array.isArray(list) ? list : [];
  }, [dueOnly, dueRemindersResponse, allRemindersResponse]);

  const isLoading = dueOnly ? isLoadingDue : isLoadingAll;

  // Branch & Doctor dropdown options for filters
  const { data: branchesResponse } = useGetAllBranches(i18next.language, true, { limit: 100 });
  const { data: doctorsResponse } = useGetAllDoctors(i18next.language, true, { limit: 100 });

  const branchOptions = useMemo(() => {
    const list = branchesResponse?.data?.data || branchesResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((b) => ({ value: b._id || b.id, label: b.name || 'Branch' }));
  }, [branchesResponse]);

  const doctorOptions = useMemo(() => {
    const list = doctorsResponse?.data?.data || doctorsResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((d) => ({ value: d._id || d.id, label: d.name ? `Dr. ${d.name}` : 'Doctor' }));
  }, [doctorsResponse]);

  // ---------------- Modal & Confirm helpers ----------------
  const openModal = useCallback((type, data = null) => {
    setModal({ type, data });
  }, []);

  const closeModal = useCallback(() => {
    setModal({ type: null, data: null });
  }, []);

  const openConfirm = useCallback((type, data = null) => {
    setConfirm({ type, data });
  }, []);

  const closeConfirm = useCallback(() => {
    setConfirm({ type: null, data: null });
  }, []);

  const updateFilters = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters({
      type: '',
      status: '',
      branch: '',
      doctor: '',
      startDate: '',
      endDate: '',
    });
  }, []);

  // ---------------- Actions ----------------
  const changeStatusHandler = useCallback(
    async (reminder, newStatus) => {
      const reminderId = reminder._id || reminder.id;
      if (!reminderId) return;

      try {
        await ReminderApiEndpoints.updateReminderStatus(reminderId, newStatus);
        enqueueSnackbar(
          t('reminders.toast.status_updated') || `Status updated to ${newStatus}`
        );

        queryClient.invalidateQueries({ queryKey: ['all-reminders'] });
        queryClient.invalidateQueries({ queryKey: ['due-reminders'] });
      } catch (err) {
        const errorMsg = err?.response?.data?.message || err?.message || t('common.toast_err');
        enqueueSnackbar(errorMsg, { variant: 'error' });
      }
    },
    [enqueueSnackbar, t]
  );

  const cancelReminderHandler = useCallback(async () => {
    if (!confirm.data) return;
    const reminderId = confirm.data._id || confirm.data.id;

    try {
      setLoading(true);
      await ReminderApiEndpoints.deleteReminder(reminderId);

      enqueueSnackbar(t('reminders.toast.cancelled') || 'Reminder cancelled successfully');

      queryClient.invalidateQueries({ queryKey: ['all-reminders'] });
      queryClient.invalidateQueries({ queryKey: ['due-reminders'] });

      closeConfirm();
    } catch (err) {
      const errorMsg = err?.response?.data?.message || err?.message || t('common.toast_err');
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [confirm.data, closeConfirm, enqueueSnackbar, t]);

  return {
    // state
    t,
    reminders,
    isLoading,
    dueOnly,
    searchValue,
    debouncedSearchValue,
    filters,
    modal,
    confirm,
    loading,
    branchOptions,
    doctorOptions,

    // setters
    setDueOnly,
    setSearchValue,

    // helpers
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    updateFilters,
    handleClearFilters,

    // actions
    changeStatusHandler,
    cancelReminderHandler,
  };
}
