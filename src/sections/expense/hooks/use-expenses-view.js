import { useSnackbar } from 'notistack';
import { useState, useEffect } from 'react';

import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import ExpenseApiEndpoints from 'src/services/expense/api';

// ----------------------------------------------------------------------

export function useExpensesView(expenseData = null) {
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslate();
  const { view, setView } = useViewMode('list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 1000);

  const [filters, setFilters] = useState({
    branch: '',
    category: '',
    paymentMethod: '',
    startDate: '',
    endDate: '',
  });

  const [sort, setSort] = useState({
    by: '',
    dir: 'desc',
  });

  const [modal, setModal] = useState({
    type: expenseData ? 'details' : null,
    data: expenseData || null,
  });

  const [confirm, setConfirm] = useState({
    type: null,
    data: null,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (expenseData) {
      setModal({
        type: 'details',
        data: expenseData,
      });
    }
  }, [expenseData]);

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
      paymentMethod: '',
      startDate: '',
      endDate: '',
    });
  };

  // ---------------- actions ----------------
  const deleteExpenseHandler = async () => {
    try {
      setLoading(true);
      const expenseId = confirm.data._id || confirm.data.id;
      await ExpenseApiEndpoints.deleteExpense({ _id: expenseId });
      enqueueSnackbar(t('expenses.toast.expense_deleted_toast') || 'Expense deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['all-expenses'] });
      queryClient.invalidateQueries({ queryKey: ['expense-summary'] });
      queryClient.invalidateQueries({ queryKey: ['expense-details'] });
      closeConfirm();
    } catch (e) {
      const errorMsg =
        e?.response?.data?.message || t('common.toast_err') || 'Error deleting expense';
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
    deleteExpenseHandler,
  };
}
