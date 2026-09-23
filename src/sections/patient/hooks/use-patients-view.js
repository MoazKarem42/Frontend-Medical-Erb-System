import { useState } from 'react';
import { useSnackbar } from 'notistack';

import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import PatientApiEndpoints from 'src/services/patient/api';

export function usePatientsView() {
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslate();
  const { view, setView } = useViewMode('list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 1000);

  const [filters, setFilters] = useState({
    branch: '',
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
    });
  };

  // ---------------- actions ----------------
  const deletePatientHandler = async () => {
    try {
      setLoading(true);
      const patientId = confirm.data._id || confirm.data.id;
      await PatientApiEndpoints.deletePatient({ _id: patientId });
      enqueueSnackbar(t('patients.toast.patient_deleted_toast'));
      queryClient.invalidateQueries({ queryKey: ['all-patients'] });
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
    haveAddPatientAccess: true,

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
    deletePatientHandler,
  };
}
