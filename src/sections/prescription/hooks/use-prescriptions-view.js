import { useState } from 'react';
import { useSnackbar } from 'notistack';

import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import PrescriptionApiEndpoints from 'src/services/prescription/api';

export function usePrescriptionsView(prescriptionData = null) {
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslate();
  const { view, setView } = useViewMode('list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 1000);

  const [filters, setFilters] = useState({
    branch: '',
    doctor: '',
    patient: '',
    date: '',
  });

  const [sort, setSort] = useState({
    by: '',
    dir: 'desc',
  });

  const [modal, setModal] = useState({
    type: prescriptionData ? 'details' : null, // 'create' | 'edit' | 'details' | 'filter' | 'whatsapp'
    data: prescriptionData || null,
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
      doctor: '',
      patient: '',
      date: '',
    });
  };

  // ---------------- actions ----------------
  const deletePrescriptionHandler = async () => {
    try {
      setLoading(true);
      const prescriptionId = confirm.data._id || confirm.data.id;
      await PrescriptionApiEndpoints.deletePrescription({ _id: prescriptionId });
      enqueueSnackbar(t('prescriptions.toast.prescription_deleted_toast'));
      queryClient.invalidateQueries({ queryKey: ['all-prescriptions'] });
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
    deletePrescriptionHandler,
  };
}
