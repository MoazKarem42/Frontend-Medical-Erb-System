import i18next from 'i18next';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllBranches } from 'src/services/branch/queries';

// ----------------------------------------------------------------------

export function useExpenseFilterPopup({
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
      { value: '', label: t('common.all') || 'All Branches' },
      ...list.map((b) => ({
        value: b._id || b.id,
        label: b.name || 'Branch',
      })),
    ];
  }, [branchesResponse, t]);

  const categoryOptions = useMemo(
    () => [
      { value: '', label: t('expenses.categories.all') || 'All Categories' },
      { value: 'rent', label: t('expenses.categories.rent') || 'Rent' },
      { value: 'salaries', label: t('expenses.categories.salaries') || 'Salaries' },
      { value: 'utilities', label: t('expenses.categories.utilities') || 'Utilities' },
      { value: 'medical_supplies', label: t('expenses.categories.medical_supplies') || 'Medical Supplies' },
      { value: 'office_supplies', label: t('expenses.categories.office_supplies') || 'Office Supplies' },
      { value: 'maintenance', label: t('expenses.categories.maintenance') || 'Maintenance' },
      { value: 'marketing', label: t('expenses.categories.marketing') || 'Marketing' },
      { value: 'taxes', label: t('expenses.categories.taxes') || 'Taxes' },
      { value: 'other', label: t('expenses.categories.other') || 'Other' },
    ],
    [t]
  );

  const paymentMethodOptions = useMemo(
    () => [
      { value: '', label: t('expenses.methods.all') || 'All Methods' },
      { value: 'cash', label: t('expenses.methods.cash') || 'Cash' },
      { value: 'card', label: t('expenses.methods.card') || 'Credit/Debit Card' },
      { value: 'bank_transfer', label: t('expenses.methods.bank_transfer') || 'Bank Transfer' },
      { value: 'check', label: t('expenses.methods.check') || 'Check' },
      { value: 'online', label: t('expenses.methods.online') || 'Online' },
      { value: 'other', label: t('expenses.methods.other') || 'Other' },
    ],
    [t]
  );

  const methods = useForm({
    defaultValues: {
      branch: data?.branch || '',
      category: data?.category || '',
      paymentMethod: data?.paymentMethod || '',
      startDate: data?.startDate || '',
      endDate: data?.endDate || '',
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
      paymentMethod: data?.paymentMethod || '',
      startDate: data?.startDate || '',
      endDate: data?.endDate || '',
    });
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const formattedFilters = {};
    if (formValues.branch) formattedFilters.branch = formValues.branch;
    if (formValues.category) formattedFilters.category = formValues.category;
    if (formValues.paymentMethod) formattedFilters.paymentMethod = formValues.paymentMethod;

    if (formValues.startDate) {
      formattedFilters.startDate =
        typeof formValues.startDate === 'string'
          ? formValues.startDate
          : new Date(formValues.startDate).toISOString().split('T')[0];
    }
    if (formValues.endDate) {
      formattedFilters.endDate =
        typeof formValues.endDate === 'string'
          ? formValues.endDate
          : new Date(formValues.endDate).toISOString().split('T')[0];
    }

    onFiltersChange(formattedFilters);
    handleClose();
  });

  const handleClearAllClick = () => {
    reset({
      branch: '',
      category: '',
      paymentMethod: '',
      startDate: '',
      endDate: '',
    });
    handleClearFilters();
    handleClose();
  };

  return {
    methods,
    control,
    errors,
    loading,
    branchOptions,
    categoryOptions,
    paymentMethodOptions,
    onSubmit,
    handleClearAllClick,
  };
}
