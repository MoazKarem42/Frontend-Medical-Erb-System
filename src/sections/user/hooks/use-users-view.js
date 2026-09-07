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

  const [sort, setSort] = useState({
    by: '',
    dir: 'asc',
  });

  const [modal, setModal] = useState({
    type: null, // 'create' | 'edit' | 'details' | 'password' | 'permissions'
    data: null,
  });

  const [confirm, setConfirm] = useState({
    type: null, // 'delete' | 'deactivate' | 'reactivate
    data: null,
  });

  const [loading, setLoading] = useState(false);

  // ---------------- handlers ----------------
  const openModal = (type, data = null) => setModal({ type, data });

  const closeModal = () => setModal({ type: null, data: null });

  const openConfirm = (type, data) => setConfirm({ type, data });

  const closeConfirm = () => setConfirm({ type: null, data: null });

  // ---------------- actions ----------------
  const deactivateUserHandler = async () => {
    try {
      setLoading(true);
      await UserApiEndpoints.deactivateUser(`deactivate-user-${confirm.data.id}`, {
        user_id: confirm.data.id,
      });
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
      UserApiEndpoints.reactivateUser(`reactivated-user-${user.id}`, {
        user_id: user.id,
      });

      enqueueSnackbar(t('users.toast.user_reactivate_toast'));
      closeConfirm();
      queryClient.invalidateQueries({ queryKey: ['all-users'] });
    } catch (error) {
      // console.log(error?.response, 'errrrr');
      enqueueSnackbar(error?.response?.data?.error || t('common.toast_err') , {
        variant: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteUserHandler = async () => {
    try {
      setLoading(true);
      await UserApiEndpoints.deleteUser(`delete-user-${confirm.data.id}`, {
        user_id: confirm.data.id,
      });
      enqueueSnackbar(t('users.toast.user_deleted_toast'));
      queryClient.invalidateQueries({ queryKey: ['all-users'] });
      closeConfirm();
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

    // actions
    reactivateUserHandler,
    deactivateUserHandler,
    deleteUserHandler,
  };
}
