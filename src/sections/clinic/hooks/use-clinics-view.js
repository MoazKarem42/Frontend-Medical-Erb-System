import { useState } from 'react';
import { useSnackbar } from 'notistack';

import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';
import { useTranslate } from '@/locales';
import ClinicApiEndpoints from '@/services/clinic/api';
import { queryClient } from '@/utils/react-query';

export function useClinicsView() {
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslate();
  const { view, setView } = useViewMode('list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 1000);

  const [filters, setFilters] = useState({
    isActive: '',
  });

  const [sort, setSort] = useState({
    by: '',
    dir: 'asc',
  });

  const [modal, setModal] = useState({
    type: null, // 'create' | 'edit' | 'details' | 'filter'
    data: null,
  });

  const [confirm, setConfirm] = useState({
    type: null, // 'delete' | 'deactivate' | 'reactivate'
    data: null,
  });

  const [loading, setLoading] = useState(false);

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
      isActive: '',
    });
  };

  // ---------------- actions ----------------
  const deactivateClinicHandler = async () => {
    try {
      setLoading(true);
      const clinicId = confirm.data._id || confirm.data.id;
      await ClinicApiEndpoints.deactivateClinic({ _id: clinicId });
      enqueueSnackbar(t('clinics.toast.clinic_deactivated_toast'));
      queryClient.invalidateQueries({ queryKey: ['all-clinics'] });
      closeConfirm();
    } catch (e) {
      enqueueSnackbar(e?.response?.data?.message || t('common.toast_err'), { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const reactivateClinicHandler = async (clinic) => {
    try {
      setLoading(true);
      const clinicId = clinic._id || clinic.id;
      await ClinicApiEndpoints.reactivateClinic({ _id: clinicId });

      enqueueSnackbar(t('clinics.toast.clinic_reactivate_toast'));
      closeConfirm();
      queryClient.invalidateQueries({ queryKey: ['all-clinics'] });
    } catch (error) {
      enqueueSnackbar(
        error?.response?.data?.message || error?.response?.data?.error || t('common.toast_err'),
        {
          variant: 'error',
        }
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteClinicHandler = async () => {
    try {
      setLoading(true);
      const clinicId = confirm.data._id || confirm.data.id;
      await ClinicApiEndpoints.deleteClinic({ _id: clinicId });
      enqueueSnackbar(t('clinics.toast.clinic_deleted_toast'));
      queryClient.invalidateQueries({ queryKey: ['all-clinics'] });
      closeConfirm();
    } catch (e) {
      enqueueSnackbar(e?.response?.data?.message || t('common.toast_err'), { variant: 'error' });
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
    haveAddClinicAccess: true,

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
    reactivateClinicHandler,
    deactivateClinicHandler,
    deleteClinicHandler,
  };
}
