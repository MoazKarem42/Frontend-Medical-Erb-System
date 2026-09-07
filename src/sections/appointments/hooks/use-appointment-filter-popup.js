// React
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

// Third-party
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import i18next from 'i18next';

// Services
import { useGetAssigneesList } from '@/services/assignees/queries';
import { useGetAllBranches } from '@/services/branches/queries';
import { useGetLeadsList } from '@/services/leads/queries';

// Hooks
import { useDebounce } from '@/hooks/use-debounce';
import { usePermission } from '@/hooks/use-permission';

// Constants
import { permissions } from '@/constants/permissions';

const DEFAULT_PAGINATION = {
  page: 1,
  page_size: 10,
};

export function useAppointmentFilterPopup({ data, onFiltersChange, handleClearFilters, handleClose }) {
  const [loading] = useState(false);

  const { haveAccess } = usePermission();
  const haveAssigneesAccess = haveAccess(permissions.assignees.list);
  const haveLeadsAccess =
    haveAccess(permissions.leads.viewGroup) ||
    haveAccess(permissions.leads.viewOrg) ||
    haveAccess(permissions.leads.viewOwn);
  const haveBranchesAccess = haveAccess(permissions.branches.view);

  const methods = useForm({});
  const { handleSubmit, control, reset, watch } = methods;
  const values = watch();

  // Assignees
  const [allAssigneesList, setAllAssigneesList] = useState([]);
  const [assigneeSearchTerm, setAssigneeSearchTerm] = useState(null);
  const debouncedAssigneeSearchTerm = useDebounce(assigneeSearchTerm, 400);
  const [assigneePagination, setAssigneePagination] = useState({
    page: DEFAULT_PAGINATION.page,
    page_size: DEFAULT_PAGINATION.page_size,
  });

  const assigneesQueryEnabled =
    (assigneePagination.page === 1 &&
      (debouncedAssigneeSearchTerm || !debouncedAssigneeSearchTerm)) ||
    (assigneePagination.page > 1 && !debouncedAssigneeSearchTerm);

  const { data: assigneesData } = useGetAssigneesList(
    i18next.language,
    Boolean(haveAssigneesAccess && assigneesQueryEnabled),
    {
      key: 'all-assignees',
      page: assigneePagination.page,
      page_size: assigneePagination.page_size,
      search: debouncedAssigneeSearchTerm,
    }
  );

  useEffect(() => {
    setAssigneePagination((prev) => ({ ...prev, page: 1 }));
    setAllAssigneesList([]);
  }, [debouncedAssigneeSearchTerm]);

  const handleLoadMoreAssignees = () => {
    setAssigneePagination((prev) => ({
      ...prev,
      page: prev.page + 1,
    }));
  };

  useEffect(() => {
    const newAssignees = assigneesData?.results || [];
    if (!newAssignees.length) return;

    setAllAssigneesList((prevAssignees) => {
      if (assigneePagination.page === 1) {
        return [...newAssignees];
      }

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
  }, [assigneesData?.results, assigneePagination.page]);

  // Branches
  const [allBranchesList, setAllBranchesList] = useState([]);
  const [branchesPagination, setBranchesPagination] = useState({
    page: DEFAULT_PAGINATION.page,
    page_size: DEFAULT_PAGINATION.page_size,
  });
  const [searchBranchTerm, setSearchBranchTerm] = useState(null);
  const debouncedSearchBranchTerm = useDebounce(searchBranchTerm, 400);

  const branchesQueryEnabled =
    (branchesPagination.page === 1 && (debouncedSearchBranchTerm || !debouncedSearchBranchTerm)) ||
    (branchesPagination.page > 1 && !debouncedSearchBranchTerm);

  const { data: branchesData } = useGetAllBranches(
    i18next.language,
    Boolean(branchesQueryEnabled && haveBranchesAccess),
    {
      key: 'all-branches',
      page: branchesPagination.page,
      page_size: branchesPagination.page_size,
      search: debouncedSearchBranchTerm,
    }
  );

  const handleLoadMoreBranches = () => {
    setBranchesPagination((prev) => ({
      ...prev,
      page: prev.page + 1,
    }));
  };

  useEffect(() => {
    if (!branchesData?.results) return;

    setAllBranchesList((prevBranches) => {
      if (branchesPagination.page === 1) {
        return [...branchesData.results];
      }
      const ids = new Set(prevBranches.map((b) => b.id));
      const combined = [...prevBranches];
      branchesData.results.forEach((branch) => {
        if (!ids.has(branch.id)) {
          combined.push(branch);
          ids.add(branch.id);
        }
      });
      return combined;
    });
  }, [branchesData?.results, branchesPagination.page]);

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
    reset({
      lead_id: +data?.lead_id,
      assignee_id: +data?.assignee_id,
      branch_id: data?.branch_id ? +data.branch_id : '',
      date: data?.date,
      status: data?.status || '',
    });
  }, [data, reset]);

  dayjs.extend(utc);

  const handleDueDateChange = (value) => {
    reset({
      ...values,
      date: value && dayjs(value).isValid() ? dayjs(value).format('YYYY-MM-DD') : null,
    });
  };

  const onSubmit = handleSubmit((formValues) => {
    onFiltersChange(formValues);
    handleClose();
  });

  const handleClearAllClick = () => {
    handleClearFilters();
    reset({
      lead_id: '',
      date: '',
      assignee_id: '',
      branch_id: '',
      status: '',
    });
  };

  return {
    loading,
    methods,
    onSubmit,
    control,
    values,
    handleDueDateChange,
    handleClearAllClick,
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
    searchBranchTerm,
    setSearchBranchTerm,
    handleLoadMoreBranches,
    branchesData,
    haveBranchesAccess,
  };
}
