import * as Yup from 'yup';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useMemo, useState, useEffect, useCallback } from 'react';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import ExpenseApiEndpoints from 'src/services/expense/api';
import { useGetAllBranches } from 'src/services/branch/queries';
import { useAuthContext } from '@/auth/hooks';
import useExpenseReceiptUpload from './use-expense-receipt-upload';

// ----------------------------------------------------------------------

export default function useCreateEditExpense({ handleClose, data, open }) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(false);
const {clinicId} = useAuthContext()
  // Queries for dynamic branch selector
  const { data: branchesResponse } = useGetAllBranches(i18next.language, Boolean(open), {
    limit: 100,
  });

  const rawBranchesList = useMemo(
    () => branchesResponse?.data?.data || branchesResponse?.data || [],
    [branchesResponse]
  );

  const branchOptions = useMemo(() => {
    if (!Array.isArray(rawBranchesList)) return [];
    return rawBranchesList.map((b) => ({
      value: b._id || b.id,
      label: b.name || 'Branch',
    }));
  }, [rawBranchesList]);

  const categoryOptions = useMemo(
    () => [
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
      { value: 'cash', label: t('expenses.methods.cash') || 'Cash' },
      { value: 'card', label: t('expenses.methods.card') || 'Credit/Debit Card' },
      { value: 'bank_transfer', label: t('expenses.methods.bank_transfer') || 'Bank Transfer' },
      { value: 'check', label: t('expenses.methods.check') || 'Check' },
      { value: 'online', label: t('expenses.methods.online') || 'Online' },
      { value: 'other', label: t('expenses.methods.other') || 'Other' },
    ],
    [t]
  );

  const defaultValues = useMemo(() => {
    if (!data) {
      return {
        branch: '',
        title: '',
        amount: '',
        category: '',
        date: new Date().toISOString().split('T')[0],
        paymentMethod: 'cash',
        receiptNumber: '',
        description: '',
        receiptImage: null,
      };
    }

    const branchVal =
      typeof data.branch === 'object' && data.branch !== null
        ? data.branch._id || data.branch.id
        : data.branch || '';

    const dateVal = data.date
      ? new Date(data.date).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0];

    return {
      branch: branchVal,
      title: data.title || '',
      amount: data.amount ?? '',
      category: data.category || '',
      date: dateVal,
      paymentMethod: data.paymentMethod || 'cash',
      receiptNumber: data.receiptNumber || '',
      description: data.description || '',
      receiptImage: data.receiptImage || null,
    };
  }, [data]);

  const ExpenseSchema = useMemo(
    () =>
      Yup.object().shape({
        branch: Yup.string().required(t('expenses.form.validation.branch_required') || 'Branch is required'),
        title: Yup.string()
          .trim()
          .required(t('expenses.form.validation.title_required') || 'Title is required'),
        amount: Yup.number()
          .typeError(t('expenses.form.validation.amount_number') || 'Amount must be a number')
          .positive(t('expenses.form.validation.amount_min') || 'Amount must be greater than 0')
          .min(0.01, t('expenses.form.validation.amount_min') || 'Amount must be at least 0.01')
          .required(t('expenses.form.validation.amount_required') || 'Amount is required'),
        category: Yup.string().nullable().notRequired(),
        date: Yup.mixed().nullable().notRequired(),
        paymentMethod: Yup.string().nullable().notRequired(),
        receiptNumber: Yup.string().nullable().notRequired(),
        description: Yup.string().nullable().notRequired(),
        receiptImage: Yup.mixed().nullable().notRequired(),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(ExpenseSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    reset,
    control,
    setValue,
    watch,
    formState: { errors },
  } = methods;

  const {
    receiptData,
    receiptImagePreview,
    progress: receiptProgress,
    isUploading: isReceiptUploading,
    handleDropReceiptImage,
    handleRemoveReceiptImage,
    reset: resetReceipt,
  } = useExpenseReceiptUpload(data?.receiptImage || null);

  useEffect(() => {
    if (open) {
      reset(defaultValues);
      if (!data) {
        resetReceipt();
      }
    }
  }, [open, defaultValues, reset, data, resetReceipt]);

  // Form Submit Handler (Pure JSON payload with direct upload metadata)
  const onSubmit = handleSubmit(async (formValues) => {
    if (isReceiptUploading) {
      enqueueSnackbar(
        t('expenses.form.uploading_receipt_warning') || 'Please wait for receipt image to finish uploading',
        { variant: 'warning' }
      );
      return;
    }

    try {
      setLoading(true);

      const jsonPayload = {
        branch: formValues.branch,
        title: formValues.title.trim(),
        amount: Number(formValues.amount),
        clinicId,
        category: formValues.category?.trim() || undefined,
        date: formValues.date ? new Date(formValues.date).toISOString() : undefined,
        paymentMethod: formValues.paymentMethod?.trim() || undefined,
        receiptNumber: formValues.receiptNumber?.trim() || undefined,
        description: formValues.description?.trim() || undefined,
        receiptImage: receiptData
          ? typeof receiptData === 'object' && receiptData.url
            ? { url: receiptData.url, publicId: receiptData.publicId || '' }
            : receiptData
          : null,
      };

      if (data) {
        jsonPayload._id = data._id || data.id;
        await ExpenseApiEndpoints.editExpense(jsonPayload);
        enqueueSnackbar(
          t('expenses.toast.expense_updated_toast') || 'Expense updated successfully'
        );
      } else {
        await ExpenseApiEndpoints.createExpense(jsonPayload);
        enqueueSnackbar(
          t('expenses.toast.expense_created_toast') || 'Expense created successfully'
        );
      }

      queryClient.invalidateQueries({ queryKey: ['all-expenses'] });
      queryClient.invalidateQueries({ queryKey: ['expense-summary'] });
      queryClient.invalidateQueries({ queryKey: ['expense-details'] });

      handleClose();
      reset();
      resetReceipt();
    } catch (e) {
      const errorMsg =
        e?.response?.data?.message ||
        t('common.toast_err') ||
        'Error occurred while saving expense';
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  });

  return {
    methods,
    control,
    errors,
    loading,
    branchOptions,
    categoryOptions,
    paymentMethodOptions,
    receiptImagePreview,
    receiptProgress,
    isReceiptUploading,
    handleDropReceiptImage,
    handleRemoveReceiptImage,
    onSubmit,
  };
}
