import i18next from 'i18next';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllBranches } from 'src/services/branch/queries';

export function useServiceFilterPopup({
  data,
  onFiltersChange,
  handleClearFilters,
  handleClose,
  open,
}) {
  const { t } = useTranslate();
  const [loading] = useState(false);

  const { data: branchesResponse } = useGetAllBranches(i18next.language, Boolean(open), {
    limit: 100,
  });

  const branchOptions = useMemo(() => {
    const list = branchesResponse?.data?.data || branchesResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return [
      { value: '', label: t('services.filter_popup.fields.branch.placeholder') || 'All Branches' },
      ...list.map((b) => ({
        value: b._id || b.id,
        label: b.name || b.title || '-',
      })),
    ];
  }, [branchesResponse, t]);

  const categoryOptions = useMemo(
    () => [
      { value: '', label: t('services.categories.all') || 'All Categories' },
      { value: 'general', label: t('services.categories.general') || 'General' },
      { value: 'consultation', label: t('services.categories.consultation') || 'Consultation' },
      { value: 'dental', label: t('services.categories.dental') || 'Dental' },
      { value: 'lab', label: t('services.categories.lab') || 'Laboratory' },
      { value: 'surgery', label: t('services.categories.surgery') || 'Surgery' },
      { value: 'radiology', label: t('services.categories.radiology') || 'Radiology' },
      { value: 'pediatrics', label: t('services.categories.pediatrics') || 'Pediatrics' },
      { value: 'dermatology', label: t('services.categories.dermatology') || 'Dermatology' },
      { value: 'other', label: t('services.categories.other') || 'Other' },
    ],
    [t]
  );

  const methods = useForm({
    defaultValues: {
      branch: data?.branch || '',
      category: data?.category || '',
    },
  });

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = methods;

  useEffect(() => {
    reset({
      branch: data?.branch || '',
      category: data?.category || '',
    });
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const formattedFilters = {};
    if (formValues.branch) formattedFilters.branch = formValues.branch;
    if (formValues.category) formattedFilters.category = formValues.category;

    onFiltersChange(formattedFilters);
    handleClose();
  });

  const handleClearAllClick = () => {
    reset({
      branch: '',
      category: '',
    });
    handleClearFilters();
    handleClose();
  };

  return {
    t,
    loading,
    methods,
    control,
    errors,
    branchOptions,
    categoryOptions,
    onSubmit,
    handleClearAllClick,
  };
}
