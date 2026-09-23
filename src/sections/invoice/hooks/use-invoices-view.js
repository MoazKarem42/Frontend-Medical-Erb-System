import { useState , useEffect } from 'react';
import { useSnackbar } from 'notistack';

import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import InvoiceApiEndpoints from 'src/services/invoice/api';

export function useInvoicesView(invoiceData = null) {
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslate();
  const { view, setView } = useViewMode('list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 1000);

  const [filters, setFilters] = useState({
    branch: '',
    doctor: '',
    patient: '',
    service: '',
    status: '',
  });

  const [sort, setSort] = useState({
    by: '',
    dir: 'desc',
  });

  const [modal, setModal] = useState({
    type: invoiceData ? 'details' : null, // 'create' | 'edit' | 'details' | 'filter'
    data: invoiceData || null,
  });

  const [confirm, setConfirm] = useState({
    type: null, // 'delete'
    data: null,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (invoiceData) {
      setModal({
        type: 'details',
        data: invoiceData,
      });
    }
  }, [invoiceData]);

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
      service: '',
      status: '',
    });
  };

  // ---------------- actions ----------------
  const deleteInvoiceHandler = async () => {
    try {
      setLoading(true);
      const invoiceId = confirm.data._id || confirm.data.id;
      await InvoiceApiEndpoints.deleteInvoice({ _id: invoiceId });
      enqueueSnackbar(t('invoices.toast.invoice_deleted_toast') || 'Invoice deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['all-invoices'] });
      closeConfirm();
    } catch (e) {
      const errorMsg = e?.response?.data?.message || t('common.toast_err') || 'Error deleting invoice';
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
    deleteInvoiceHandler,
  };
}
