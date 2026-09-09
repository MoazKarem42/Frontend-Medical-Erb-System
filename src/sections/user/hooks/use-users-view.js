//import from hooks
import { useDebounce } from 'src/hooks/use-debounce';
import { usePermission } from '@/hooks/use-permission';

import { permissions } from '@/constants/permissions';
import { useSnackbar } from 'notistack';
import { useState } from 'react';

// services
import { queryClient } from '@/utils/react-query';
import UserApiEndpoints from '@/services/user/api';
import { useTranslate } from '@/locales';

export function useUsersView() {
  const { enqueueSnackbar } = useSnackbar();
  const { haveAccess } = usePermission();
  const { t } = useTranslate();
  const [view, setView] = useState('list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 1000);

  const [filters, setFilters] = useState({
    role: '',
    isActive: '',
  });

  const [sort, setSort] = useState({
    by: '',
    dir: 'asc',
  });

  const [modal, setModal] = useState({
    type: null, // 'create' | 'edit' | 'details' | 'password' | 'filter'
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
      role: '',
      isActive: '',
    });
  };

  // ---------------- actions ----------------
  const deactivateUserHandler = async () => {
    try {
      setLoading(true);
      const userId = confirm.data._id || confirm.data.id;
      await UserApiEndpoints.deactivateUser({ _id: userId });
      enqueueSnackbar(t('users.toast.user_deactivated_toast'));
      queryClient.invalidateQueries({ queryKey: ['all-users'] });
      closeConfirm();
    } catch (e) {
      enqueueSnackbar(t('common.toast_err'), { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const reactivateUserHandler = async (user) => {
    try {
      setLoading(true);
      const userId = user._id || user.id;
      await UserApiEndpoints.reactivateUser({ _id: userId });

      enqueueSnackbar(t('users.toast.user_reactivate_toast'));
      closeConfirm();
      queryClient.invalidateQueries({ queryKey: ['all-users'] });
    } catch (error) {
      enqueueSnackbar(error?.response?.data?.error || t('common.toast_err'), {
        variant: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteUserHandler = async () => {
    try {
      setLoading(true);
      const userId = confirm.data._id || confirm.data.id;
      await UserApiEndpoints.deleteUser({ _id: userId });
      enqueueSnackbar(t('users.toast.user_deleted_toast'));
      queryClient.invalidateQueries({ queryKey: ['all-users'] });
      closeConfirm();
    } catch (e) {
      enqueueSnackbar(t('common.toast_err'), { variant: 'error' });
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
    haveAddUserAccess: haveAccess(permissions.users.add),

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
    reactivateUserHandler,
    deactivateUserHandler,
    deleteUserHandler,
  };
}
