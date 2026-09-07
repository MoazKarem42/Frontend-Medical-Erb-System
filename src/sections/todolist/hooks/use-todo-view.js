import { useEffect, useState } from 'react';
import { useSnackbar } from 'notistack';
import { useSearchParams } from 'react-router-dom';

import { useDebounce } from 'src/hooks/use-debounce';
import { usePermission } from '@/hooks/use-permission';
import { permissions } from '@/constants/permissions';

import { queryClient } from '@/utils/react-query';
import ToDoListApiEndpoints from '@/services/to-do-list/api';
import { useTranslate } from '@/locales';

export function useToDoListView({ setPage, taskIdParam }) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const { haveAccess } = usePermission();
  const [isLoading, setIsLoading] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();

  // ---------------- View ----------------
  const [view, setView] = useState(searchParams.get('view') || 'list');

  // ---------------- modal ----------------
  const [modal, setModal] = useState({
    type: null, // create | edit
    data: null,
  });

  // ---------------- confirm dialogs ----------------
  const [confirm, setConfirm] = useState({
    type: null, // delete task
    data: null,
  });

  // ---------------- Filters ----------------
  const filterKeys = [
    'status',
    'priority',
    'assigned_to',
    'start_date_from',
    'start_date_to',
    'due_date_from',
    'due_date_to',
  ];

  const [filters, setFilters] = useState({
    status: searchParams.get('status') || '',
    priority: searchParams.get('priority') || '',
    assigned_to: searchParams.get('assigned_to') || '',
    start_date_from: searchParams.get('start_date_from') || '',
    start_date_to: searchParams.get('start_date_to') || '',
    due_date_from: searchParams.get('due_date_from') || '',
    due_date_to: searchParams.get('due_date_to') || '',
  });

  useEffect(() => {
    setFilters({
      status: searchParams.get('status') || '',
      priority: searchParams.get('priority') || '',
      assigned_to: searchParams.get('assigned_to') || '',
      start_date_from: searchParams.get('start_date_from') || '',
      start_date_to: searchParams.get('start_date_to') || '',
      due_date_from: searchParams.get('due_date_from') || '',
      due_date_to: searchParams.get('due_date_to') || '',
    });
  }, [searchParams]);

  const updateFilters = (newFilters) => {
    setFilters(newFilters);

    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);

      filterKeys.forEach((key) => newParams.delete(key));

      Object.entries(newFilters).forEach(([key, value]) => {
        if (value) newParams.set(key, value);
      });

      return newParams;
    });
  };

  const submitFilters = (newFilters) => {
    setPage(1);
    updateFilters(newFilters);
  };

  const handleClearFilters = () => {
    const cleared = {
      status: '',
      priority: '',
      assigned_to: '',
      start_date_from: '',
      start_date_to: '',
      due_date_from: '',
      due_date_to: '',
    };

    setPage(1);
    updateFilters(cleared);
  };

  // ---------------- Search ----------------
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 1000);

  // ---------------- Sort ----------------
  const [sortBy, setSortBy] = useState(searchParams.get('sort_by') || 'due_date_desc');

const handleSortChange = (value) => {
  setSortBy(value);
  setPage(1);

    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);

      if (!value) {
        newParams.delete('sort_by');
      } else {
        newParams.set('sort_by', value);
      }

      return newParams;
    });
  };

  // ---------------- helpers ----------------

  const openModal = (type, data = null) => setModal({ type, data });
  const closeModal = () => setModal({ type: null, data: null });

  const openConfirm = (type, data) => setConfirm({ type, data });
  const closeConfirm = () => setConfirm({ type: null, data: null });

  // ---------------- Actions ----------------
  const handleChangePriority = async (row, value) => {
    setIsLoading(true);
    try {
      await ToDoListApiEndpoints.updateTask(`update-task-${row.id}`, {
        id: row.id,
        priority: value,
      });

      enqueueSnackbar(t('todo_list.toast.todo_updated_priority'));

      queryClient.invalidateQueries({
        queryKey: [view === 'list' ? 'all-to-do-list' : 'all-to-do-list-grid'],
      });
    } catch (error) {
      enqueueSnackbar(error?.response?.data?.error || t('common.toast_err'), {
        variant: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangeStatus = async (row, value) => {
    setIsLoading(true);
    try {
      await ToDoListApiEndpoints.updateTask(`update-task-${row.id}`, {
        id: row.id,
        status: value,
      });

      enqueueSnackbar(t('todo_list.toast.todo_updated_status'));

      if (taskIdParam) {
        queryClient.invalidateQueries({
          queryKey: ['to-do-list-details'],
        });
      }

      queryClient.invalidateQueries({
        queryKey: [view === 'list' ? 'all-to-do-list' : 'all-to-do-list-grid'],
      });
    } catch (error) {
      enqueueSnackbar(error?.response?.data?.error || t('common.toast_err'), {
        variant: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteTask = async () => {
    const taskId = confirm?.data?.id;
    if (!taskId) return;

    setIsLoading(true);

    try {
      await ToDoListApiEndpoints.deleteTask(`delete-task-${taskId}`, {
        id: taskId,
      });

      enqueueSnackbar(t('todo_list.toast.todo_deleted_successfully'));

      setConfirm({ open: false, data: null });

      queryClient.invalidateQueries({
        queryKey: [view === 'list' ? 'all-to-do-list' : 'all-to-do-list-grid'],
      });
    } catch (error) {
      enqueueSnackbar(error?.response?.data?.error || t('common.toast_err'), {
        variant: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- Permissions ----------------
  const canAddTask =
    haveAccess(permissions.tasks.add) &&
    haveAccess(permissions.users.list) &&
    haveAccess(permissions.tasks.changeStatus);

  return {
    view,
    setView,
    isLoading,
    setIsLoading,
    filters,
    submitFilters,
    handleClearFilters,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    sortBy,
    handleSortChange,
    canAddTask,
    confirm,
    modal,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    handleChangePriority,
    handleChangeStatus,
    handleDeleteTask,
  };
}
