import { useState } from 'react';
import { useSnackbar } from 'notistack';

import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import ServiceApiEndpoints from 'src/services/service/api';

export function useServicesView(serviceData = null) {
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslate();
  const { view, setView } = useViewMode('list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 1000);

  const [filters, setFilters] = useState({
    branch: '',
    category: '',
  });

  const [sort, setSort] = useState({
    by: '',
    dir: 'desc',
  });

  const [modal, setModal] = useState({
    type: serviceData ? 'details' : null, // 'create' | 'edit' | 'details' | 'filter'
    data: serviceData || null,
  });

  const [confirm, setConfirm] = useState({
    type: null, // 'delete'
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
      branch: '',
      category: '',
    });
  };

  // ---------------- actions ----------------
  const deleteServiceHandler = async () => {
    try {
      setLoading(true);
      const serviceId = confirm.data._id || confirm.data.id;
      await ServiceApiEndpoints.deleteService(serviceId);
      enqueueSnackbar(t('services.toast.service_deleted_toast') || 'Service deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['all-services'] });
      closeConfirm();
    } catch (e) {
      const errorMsg = e?.response?.data?.message || t('common.toast_err') || 'Error deleting service';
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
    deleteServiceHandler,
  };
}
