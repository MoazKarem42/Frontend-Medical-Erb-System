import { useSnackbar } from 'notistack';
import { useState, useEffect } from 'react';

import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import PaymentApiEndpoints from 'src/services/payment/api';

export function usePaymentsView(paymentData = null) {
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslate();
  const { view, setView } = useViewMode('list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 1000);

  const [filters, setFilters] = useState({
    invoice: '',
    patient: '',
    paymentMethod: '',
    startDate: '',
    endDate: '',
  });

  const [sort, setSort] = useState({
    by: '',
    dir: 'desc',
  });

  const [modal, setModal] = useState({
    type: paymentData ? 'details' : null,
    data: paymentData || null,
  });

  const [confirm, setConfirm] = useState({
    type: null,
    data: null,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (paymentData) {
      setModal({
        type: 'details',
        data: paymentData,
      });
    }
  }, [paymentData]);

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
      invoice: '',
      patient: '',
      paymentMethod: '',
      startDate: '',
      endDate: '',
    });
  };

  // ---------------- actions ----------------
  const deletePaymentHandler = async () => {
    try {
      setLoading(true);
      const paymentId = confirm.data._id || confirm.data.id;
      await PaymentApiEndpoints.deletePayment({ _id: paymentId });
      enqueueSnackbar(t('payments.toast.payment_deleted_toast') || 'Payment deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['all-payments'] });
      queryClient.invalidateQueries({ queryKey: ['payment-details'] });
      queryClient.invalidateQueries({ queryKey: ['all-invoices'] });
      queryClient.invalidateQueries({ queryKey: ['invoice-details'] });
      closeConfirm();
    } catch (e) {
      const errorMsg = e?.response?.data?.message || t('common.toast_err') || 'Error deleting payment';
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return {
    view,
    searchValue,
    debouncedSearchValue,
    sort,
    modal,
    confirm,
    loading,
    filters,
    setView,
    setSearchValue,
    setSort,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    updateFilters,
    handleClearFilters,
    deletePaymentHandler,
  };
}
