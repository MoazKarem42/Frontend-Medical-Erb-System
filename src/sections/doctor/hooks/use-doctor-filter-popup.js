import i18next from 'i18next';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllBranches } from 'src/services/branch/queries';

export function useDoctorFilterPopup({ data, onFiltersChange, handleClearFilters, handleClose, open }) {
  const { t } = useTranslate();
  const [loading] = useState(false);

  const { data: branchesResponse } = useGetAllBranches(i18next.language, Boolean(open), {
    limit: 100,
  });

  const branchOptions = useMemo(() => {
    if (!branchesResponse?.data || !Array.isArray(branchesResponse.data)) return [];
    return branchesResponse.data.map((b) => ({
      value: b._id || b.id,
      label: b.name,
    }));
  }, [branchesResponse]);

  const statusOptions = useMemo(
    () => [
      { value: 'true', label: t('doctors.status.active') || 'Active' },
      { value: 'false', label: t('doctors.status.inactive') || 'Inactive' },
    ],
    [t]
  );

  const methods = useForm({
    defaultValues: {
      branch: data?.branch || '',
      specialty: data?.specialty || '',
      isActive: data?.isActive !== undefined ? String(data.isActive) : '',
    },
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    reset({
      branch: data?.branch || '',
      specialty: data?.specialty || '',
      isActive: data?.isActive !== undefined ? String(data.isActive) : '',
    });
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const formattedFilters = {};
    if (formValues.branch) formattedFilters.branch = formValues.branch;
    if (formValues.specialty) formattedFilters.specialty = formValues.specialty;
    if (formValues.isActive !== '') formattedFilters.isActive = formValues.isActive;

    onFiltersChange(formattedFilters);
    handleClose();
  });

  const handleClearAllClick = () => {
    handleClearFilters();
    reset({
      branch: '',
      specialty: '',
      isActive: '',
    });
    handleClose();
  };

  return {
    t,
    loading,
    methods,
    branchOptions,
    statusOptions,
    onSubmit,
    handleClearAllClick,
  };
}
