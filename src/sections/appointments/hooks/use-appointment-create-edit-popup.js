// React
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

// Third-party
import dayjs from 'dayjs';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';

// Services
import { useGetAllBranches } from '@/services/branches/queries';
import { useGetAssigneesList } from '@/services/assignees/queries';
import { useGetLeadsList } from '@/services/leads/queries';
import AppointmentsApiEndpoints from '@/services/appointments/api';

// Utils
import { setServerErrors } from 'src/helpers';
import { queryClient } from '@/utils/react-query';

// Hooks
import { useDebounce } from '@/hooks/use-debounce';
import { usePermission } from '@/hooks/use-permission';

// Constants
import { permissions } from '@/constants/permissions';
import { useTranslate } from '@/locales';

const DEFAULT_PAGINATION = {
  page: 1,
  page_size: 10,
};

const WEEKDAY_MAP = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
};

export function useAppointmentCreateEditPopup({
  handleClose,
  data,
  leadId,
  isAppointmentPage = false,
}) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const { haveAccess } = usePermission();
  const haveAssigneesAccess = haveAccess(permissions.assignees.list);
  const haveBranchesAccess = haveAccess(permissions.branches.view);
  const haveLeadsAccess =
    haveAccess(permissions.leads.viewGroup) ||
    haveAccess(permissions.leads.viewOrg) ||
    haveAccess(permissions.leads.viewOwn);

  const methods = useForm({
    defaultValues: {
      assignee: null,
      branch: null,
      visit_type: null,
      how_about_us: '',
      appointment_mode: '',
      start_time: null,
      reason_for_visit: '',
      lead: data?.lead?.id,
    },
  });

  const { handleSubmit, reset, setError, control, watch } = methods;
  const values = watch();

  // Branches
  const [allBranchesList, setAllBranchesList] = useState([]);
  const [branchTypesPagination, setBranchTypesPagination] = useState({
    page: DEFAULT_PAGINATION.page,
    page_size: DEFAULT_PAGINATION.page_size,
  });
  const [searchTerm, setSearchTerm] = useState(null);
  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  const branchesQueryEnabled =
    (branchTypesPagination.page === 1 && (debouncedSearchTerm || !debouncedSearchTerm)) ||
    (branchTypesPagination.page > 1 && !debouncedSearchTerm);

  const { data: branchesData } = useGetAllBranches(
    i18next.language,
    Boolean(branchesQueryEnabled && haveBranchesAccess),
    {
      key: 'all-branches',
      page: branchTypesPagination.page,
      page_size: branchTypesPagination.page_size,
      q: debouncedSearchTerm,
    }
  );

  const handleLoadMoreBranches = () => {
    setBranchTypesPagination((prev) => ({
      ...prev,
      page: prev.page + 1,
    }));
  };

  useEffect(() => {
    const newBranchTypes = branchesData?.results || [];
    setAllBranchesList((prevSources) => {
      const ids = new Set(prevSources.map((u) => u.id));
      const combined = [...prevSources];

      newBranchTypes.forEach((branch) => {
        if (!ids.has(branch.id)) {
          combined.push(branch);
          ids.add(branch.id);
        }
      });

      return combined;
    });
  }, [branchesData?.results]);

  // Assignees
  const [allAssigneesList, setAllAssigneesList] = useState([]);
  const [assigneeSearchTerm, setAssigneeSearchTerm] = useState(null);
  const debouncedAssigneeSearchTerm = useDebounce(assigneeSearchTerm, 400);
  const [assigneePagination, setAssigneePagination] = useState({
    page: DEFAULT_PAGINATION.page,
    page_size: DEFAULT_PAGINATION.page_size,
  });

  const { data: assigneesData } = useGetAssigneesList(
    i18next.language,
    Boolean(
      (haveAssigneesAccess &&
        assigneePagination.page === 1 &&
        (debouncedAssigneeSearchTerm || !debouncedAssigneeSearchTerm)) ||
        (assigneePagination.page > 1 && !debouncedAssigneeSearchTerm)
    ),
    {
      key: 'all-assignees',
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

  const selectedAssignee = watch('assignee');

  // Leads
  const [allLeadsList, setAllLeadsList] = useState([]);
  const [leadsSearchTerm, setLeadsSearchTerm] = useState(null);
  const debouncedLeadsSearchTerm = useDebounce(leadsSearchTerm, 400);
  const [leadsPagination, setLeadsPagination] = useState({
    page: DEFAULT_PAGINATION.page,
    page_size: DEFAULT_PAGINATION.page_size,
  });

  const leadsQueryEnabled =
    (leadsPagination.page === 1 && (debouncedLeadsSearchTerm || !debouncedLeadsSearchTerm)) ||
    (leadsPagination.page > 1 && !debouncedLeadsSearchTerm);

  const { data: LeadsData } = useGetLeadsList(
    i18next.language,
    Boolean(haveLeadsAccess && leadsQueryEnabled),
    {
      key: 'all-leads',
      page: leadsPagination.page,
      page_size: leadsPagination.page_size,
      q: debouncedLeadsSearchTerm,
    }
  );

  useEffect(() => {
    setLeadsPagination((prev) => ({ ...prev, page: 1 }));
    setAllLeadsList([]);
  }, [debouncedLeadsSearchTerm]);

  const handleLoadMoreLeads = () => {
    setLeadsPagination((prev) => ({
      ...prev,
      page: prev.page + 1,
    }));
  };

  useEffect(() => {
    const newLeads = LeadsData?.results || [];
    if (!newLeads.length) return;

    setAllLeadsList((prevLeads) => {
      if (leadsPagination.page === 1) {
        return [...newLeads];
      }

      const ids = new Set(prevLeads.map((u) => u.id));
      const combined = [...prevLeads];

      newLeads.forEach((lead) => {
        if (!ids.has(lead.id)) {
          combined.push(lead);
          ids.add(lead.id);
        }
      });

      return combined;
    });
  }, [LeadsData?.results, leadsPagination.page]);

  useEffect(() => {
    if (data) {
      reset({
        lead: data.lead?.id,
        assignee: data.assignee?.id,
        branch: data.branch?.id,
        visit_type: data?.visit_type,
        duration: data?.duration,
        how_about_us: data.how_about_us || '',
        appointment_mode: data.appointment_mode || '',
        start_time: data.start_time ? new Date(data.start_time) : null,
        reason_for_visit: data.reason_for_visit || '',
      });
    }
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const updatedFormValues = {
      ...formValues,
      start_time: formValues.start_time ? dayjs(formValues.start_time).format() : null,
      ...(leadId && { lead: leadId }),
    };

    setLoading(true);
    (data
      ? AppointmentsApiEndpoints.updateAppointment(`update-appointment-${data.id}`, {
          appointment_id: data?.id,
          ...updatedFormValues,
        })
      : AppointmentsApiEndpoints.addAppointment(`create-appointment`, updatedFormValues)
    )
      .then(() => {
        enqueueSnackbar(
          data
            ? t('appointments.toast.appointment_updated_successfully')
            : t('appointments.toast.appointment_added_successfully')
        );
        handleClose();
        queryClient.invalidateQueries({ queryKey: ['all-appointments'] });
      })
      .catch((error) => {
        if (error?.response?.data?.error) {
          enqueueSnackbar(error?.response?.data?.error, { variant: 'error' });
        } else {
          setServerErrors(error.response.data, setError);
          enqueueSnackbar('common.toast_err', { variant: 'error' });
        }
      })
      .finally(() => {
        setLoading(false);
      });
  });

  const handleStartDateChange = (value) => {
    reset({
      ...values,
      start_time: value,
    });
  };

  const handleAssigneeRequiredClick = () => {
    if (!selectedAssignee) {
      enqueueSnackbar('Please select assignee first', { variant: 'warning' });
    }
  };

  const minDate = new Date();

  const chosenAssignee = allAssigneesList.find((assignee) => assignee.id === selectedAssignee);

  const allowedDays =
    chosenAssignee?.availabilities?.map((a) => WEEKDAY_MAP[a.weekday.toLowerCase()]) || [];

  const getAvailableTimeSlots = (time) => {
    if (!chosenAssignee) return false;

    const dayOfWeek = time.getDay();
    const weekdayName = [
      'sunday',
      'monday',
      'tuesday',
      'wednesday',
      'thursday',
      'friday',
      'saturday',
    ][dayOfWeek];

    const slots = chosenAssignee.availabilities?.filter(
      (av) => av.weekday.toLowerCase() === weekdayName
    );

    if (!slots || slots.length === 0) return false;

    const currentMinutes = time.getHours() * 60 + time.getMinutes();

    return slots.some((slot) => {
      const [sh, sm] = slot.start_time.split(':').map(Number);
      const [eh, em] = slot.end_time.split(':').map(Number);

      const startMinutes = sh * 60 + sm;
      const endMinutes = eh * 60 + em;

      return currentMinutes >= startMinutes && currentMinutes <= endMinutes;
    });
  };

  const filterDate = (date) => {
    if (!chosenAssignee) return false;
    const dayOfWeek = date.getDay();
    return allowedDays.includes(dayOfWeek);
  };

  return {
    loading,
    methods,
    onSubmit,
    control,
    values,
    data,
    isAppointmentPage,
    allLeadsList,
    leadsSearchTerm,
    setLeadsSearchTerm,
    handleLoadMoreLeads,
    LeadsData,
    haveLeadsAccess,
    allAssigneesList,
    assigneeSearchTerm,
    setAssigneeSearchTerm,
    handleLoadMoreAssignees,
    assigneesData,
    haveAssigneesAccess,
    allBranchesList,
    searchTerm,
    setSearchTerm,
    handleLoadMoreBranches,
    branchesData,
    haveBranchesAccess,
    selectedAssignee,
    handleStartDateChange,
    handleAssigneeRequiredClick,
    minDate,
    filterDate,
    getAvailableTimeSlots,
  };
}
