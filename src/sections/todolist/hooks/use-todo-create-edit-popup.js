import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

// Import from External Libraries
import i18next from 'i18next';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { useForm } from 'react-hook-form';
import { useSnackbar } from 'notistack';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
// Import from Hooks
import { useDebounce } from '@/hooks/use-debounce';
import { usePermission } from '@/hooks/use-permission';

// Import from Helpers & Utils
import { setServerErrors } from 'src/helpers';
import { queryClient } from 'src/utils/react-query';
import { permissions } from '@/constants/permissions';

// Import from Services
import ToDoListApiEndpoints from '@/services/to-do-list/api';
import { useGetAllUsers } from '@/services/user/queries';
import { useTranslate } from '@/locales';

const DEFAULT_PAGINATION = {
  page: 1,
  page_size: 10,
};

const CreateEditTaskSchema = Yup.object().shape({
  title: Yup.string().required('Title is required'),
  priority: Yup.string().required('Priority is required'),
  status: Yup.string().required('Status is required'),
});
export const useToDoListCreateEditPopup = ({ data, handleClose }) => {
  const { t } = useTranslate();
  const { haveAccess } = usePermission();
  const [searchParams] = useSearchParams();
  const view = searchParams.get('view');

  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const methods = useForm({
    resolver: yupResolver(CreateEditTaskSchema),
    defaultValues: {
      title: null,
      description: null,
      assigned_to: null,
      status: null,
      priority: null,
      due_date: null,
    },
  });

  const { handleSubmit, reset, setError, control, watch } = methods;
  const values = watch();

  const haveChangeStatusAccess = haveAccess(permissions.tasks.changeStatus);
  const haveUsersAccess = haveAccess(permissions.users.list);

  // ===================== USERS =====================
  const [allUsersList, setAllUsersList] = useState([]);

  const [userSearchTerm, setUserSearchTerm] = useState(null);
  const debouncedUserSearchTerm = useDebounce(userSearchTerm, 400);

  const [userPagination, setUserPagination] = useState({
    page: DEFAULT_PAGINATION.page,
    page_size: DEFAULT_PAGINATION.page_size,
  });

  const queryEnabledUsers =
    haveUsersAccess &&
    ((userPagination.page === 1 && true) || (userPagination.page > 1 && !debouncedUserSearchTerm));

  const { data: usersData } = useGetAllUsers(i18next.language, Boolean(queryEnabledUsers), {
    key: 'all-users',
    page: userPagination.page,
    page_size: userPagination.page_size,
    search: debouncedUserSearchTerm,
  });

  const handleLoadMoreUsers = () => {
    setUserPagination((prev) => ({
      ...prev,
      page: prev.page + 1,
    }));
  };

  useEffect(() => {
    const newUsers = usersData?.results || [];

    setAllUsersList((prevUsers) => {
      const ids = new Set(prevUsers.map((u) => u.id));
      const combined = [...prevUsers];

      newUsers.forEach((user) => {
        if (!ids.has(user.id)) {
          combined.push(user);
          ids.add(user.id);
        }
      });

      return combined;
    });
  }, [usersData?.results]);

  const selectedUser = watch('assigned_to');

  useEffect(() => {
    if (data) {
      reset({
        assigned_to: data?.assigned_to_data?.id,
        status: data?.status,
        priority: data?.priority,
        due_date: data.due_date ? dayjs(data.due_date).toDate() : null,
        start_date: data.start_date ? dayjs(data.start_date).toDate() : null,
        title: data.title || '',
        description: data.description || '',
      });
    } else {
      reset({
        title: null,
        description: null,
        assigned_to: null,
        status: null,
        priority: null,
        due_date: null,
      });
    }
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const updatedFormValues = {
      ...formValues,
    };

    setLoading(true);

    (data
      ? ToDoListApiEndpoints.updateTask(`update-task-${data.id}`, {
          id: data?.id,
          ...updatedFormValues,
        })
      : ToDoListApiEndpoints.addTask(`create-task`, updatedFormValues)
    )
      .then(() => {
        enqueueSnackbar(
          data
            ? t('todo_list.toast.todo_updated_successfully')
            : t('todo_list.toast.todo_added_successfully')
        );
        handleClose();

        queryClient.invalidateQueries({
          queryKey: [
            view === 'list'
              ? 'all-to-do-list'
              : view === 'grid'
                ? 'all-to-do-list-grid'
                : 'to-do-list-details',
          ],
        });
      })
      .catch((error) => {
        if (error?.response?.data?.error) {
          enqueueSnackbar(error?.response?.data?.error, { variant: 'error' });
        } else {
          setServerErrors(error.response.data, setError);
          enqueueSnackbar(t('common.toast_err'), { variant: 'error' });
        }
      })
      .finally(() => {
        setLoading(false);
      });
  });

  dayjs.extend(utc);

  const handleDueDateChange = (value) => {
    reset({
      ...values,
      due_date:
        value && dayjs(value).isValid()
          ? dayjs(value).utc().format('YYYY-MM-DDTHH:mm:ss[Z]')
          : null,
    });
  };

  const handleStartDateChange = (value) => {
    reset({
      ...values,
      start_date:
        value && dayjs(value).isValid()
          ? dayjs(value).utc().format('YYYY-MM-DDTHH:mm:ss[Z]')
          : null,
    });
  };

  return {
    loading,
    methods,
    control,
    values,
    onSubmit,

    // users
    allUsersList,
    userSearchTerm,
    setUserSearchTerm,
    handleLoadMoreUsers,
    usersData,

    haveUsersAccess,
    haveChangeStatusAccess,

    handleDueDateChange,
    handleStartDateChange,
  };
};
