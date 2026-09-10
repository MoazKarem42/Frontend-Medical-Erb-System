import i18next from 'i18next';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllBranches } from 'src/services/branch/queries';

export function usePatientFilterPopup({ data, onFiltersChange, handleClearFilters, handleClose, open }) {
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

  const methods = useForm({
    defaultValues: {
      branch: data?.branch || '',
    },
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    reset({
      branch: data?.branch || '',
    });
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const formattedFilters = {};
    if (formValues.branch) formattedFilters.branch = formValues.branch;

    onFiltersChange(formattedFilters);
    handleClose();
  });

  const handleClearAllClick = () => {
    handleClearFilters();
    reset({
      branch: '',
    });
    handleClose();
  };

  return {
    t,
    loading,
    methods,
    branchOptions,
    onSubmit,
    handleClearAllClick,
  };
}
