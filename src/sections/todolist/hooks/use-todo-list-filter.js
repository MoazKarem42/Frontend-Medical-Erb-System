import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import i18next from 'i18next';

import { useDebounce } from '@/hooks/use-debounce';
import { usePermission } from '@/hooks/use-permission';
import { permissions } from '@/constants/permissions';
import { useGetAllUsers } from '@/services/user/queries';

const DEFAULT_PAGINATION = {
  page: 1,
  page_size: 10,
};

export const useToDoListFilter = ({ data, onFiltersChange, handleClose, handleClearFilters }) => {
  const [loading] = useState(false);

  const methods = useForm({});
  const { handleSubmit, reset, setValue, watch, control, formState } = methods;
  const formValues = watch();

  dayjs.extend(utc);

  const [allAssigneesList, setAllAssigneesList] = useState([]);
  const [assigneeSearchTerm, setAssigneeSearchTerm] = useState(null);
  const debouncedAssigneeSearchTerm = useDebounce(assigneeSearchTerm, 400);

  const [assigneePagination, setAssigneePagination] = useState({
    page: DEFAULT_PAGINATION.page,
    page_size: DEFAULT_PAGINATION.page_size,
  });

  const { haveAccess } = usePermission();
  const haveAssigneesAccess = haveAccess(permissions.users.list);

  const { data: assigneesData } = useGetAllUsers(
    i18next.language,
    Boolean(
      (haveAssigneesAccess &&
        assigneePagination.page === 1 &&
        (debouncedAssigneeSearchTerm || !debouncedAssigneeSearchTerm)) ||
        (assigneePagination.page > 1 && !debouncedAssigneeSearchTerm)
    ),
    {
      key: 'all-users',
      page: assigneePagination.page,
      page_size: assigneePagination.page_size,
      q: debouncedAssigneeSearchTerm,
    }
  );

  const handleLoadMoreAssignees = () => {
    setAssigneePagination((prev) => ({
      ...prev,
      page: prev.page + 1,
    }));
  };

  useEffect(() => {
    const newAssignees = assigneesData?.results || [];
    setAllAssigneesList((prevAssignees) => {
      const ids = new Set(prevAssignees.map((u) => u.id));
      const combined = [...prevAssignees];

      newAssignees.forEach((assignee) => {
        if (!ids.has(assignee.id)) {
          combined.push(assignee);
          ids.add(assignee.id);
        }
      });

      return combined;
    });
  }, [assigneesData?.results]);

  const onSubmit = handleSubmit((formValues) => {
    const { start_date_range, due_date_range, ...rest } = formValues;
    const updatedForm = { ...rest, assigned_to: rest?.assigned_to };
    onFiltersChange(updatedForm);
    handleClose();
  });

  const handleStartDateRangeChange = (range) => {
    const [start, end] = Array.isArray(range) ? range : [range, null];
    setValue('start_date_from', start && dayjs(start).isValid() ? dayjs(start).format('YYYY-MM-DD') : '');
    setValue('start_date_to', end && dayjs(end).isValid() ? dayjs(end).format('YYYY-MM-DD') : '');
  };

  const handleDueDateRangeChange = (range) => {
    const [start, end] = Array.isArray(range) ? range : [range, null];
    setValue('due_date_from', start && dayjs(start).isValid() ? dayjs(start).format('YYYY-MM-DD') : '');
    setValue('due_date_to', end && dayjs(end).isValid() ? dayjs(end).format('YYYY-MM-DD') : '');
  };

  useEffect(() => {
    if (data) {
      reset({
        status: data?.status,
        priority: data?.priority,
        assigned_to: +data?.assigned_to,
        start_date_from: data?.start_date_from || '',
        start_date_to: data?.start_date_to || '',
        due_date_from: data?.due_date_from || '',
        due_date_to: data?.due_date_to || '',
        start_date_range: null,
        due_date_range: null,
      });
    }
  }, [data, reset]);

  const handleClear = () => {
    handleClearFilters();
    reset({
      status: '',
      priority: '',
      assigned_to: '',
      start_date_from: '',
      start_date_to: '',
      due_date_from: '',
      due_date_to: '',
      start_date_range: null,
      due_date_range: null,
    });
    setValue('assigned_to', '');
  };

  return {
    loading,
    methods,
    formValues,
    control,
    formState,

    allAssigneesList,
    assigneeSearchTerm,
    setAssigneeSearchTerm,
    handleLoadMoreAssignees,
    assigneesData,
    haveAssigneesAccess,

    onSubmit,

    handleStartDateRangeChange,
    handleDueDateRangeChange,

    handleClear,
  };
};