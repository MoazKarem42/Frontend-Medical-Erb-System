import * as Yup from 'yup';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import ServiceApiEndpoints from 'src/services/service/api';
import { useGetAllBranches } from 'src/services/branch/queries';

export default function useCreateEditService({ handleClose, data, open }) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(false);

  // Fetch branches for selector
  const { data: branchesResponse } = useGetAllBranches(i18next.language, Boolean(open), {
    limit: 100,
  });

  const branchOptions = useMemo(() => {
    const list = branchesResponse?.data?.data || branchesResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((b) => ({
      value: b._id || b.id,
      label: b.name || b.title || '-',
    }));
  }, [branchesResponse]);

  const categoryOptions = useMemo(
    () => [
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

  const ServiceSchema = useMemo(
    () =>
      Yup.object().shape({
        name: Yup.string()
          .trim()
          .required(t('services.form.validation.name_required') || 'Service name is required')
          .min(2, t('services.form.validation.name_min') || 'Name must be at least 2 characters')
          .max(100, t('services.form.validation.name_max') || 'Name must not exceed 100 characters'),
        branch: Yup.string().required(
          t('services.form.validation.branch_required') || 'Branch is required'
        ),
        category: Yup.string(),
        price: Yup.number()
          .typeError(t('services.form.validation.price_number') || 'Price must be a valid number')
          .required(t('services.form.validation.price_required') || 'Price is required')
          .min(0, t('services.form.validation.price_min') || 'Price cannot be negative'),
        duration: Yup.number()
          .typeError(t('services.form.validation.duration_number') || 'Duration must be a number')
          .min(0, t('services.form.validation.duration_min') || 'Duration cannot be negative'),
        description: Yup.string(),
      }),
    [t]
  );

  const defaultValues = useMemo(() => {
    if (!data) {
      return {
        name: '',
        branch: '',
        category: 'general',
        price: 0,
        duration: 30,
        description: '',
      };
    }

    const branchVal =
      typeof data.branch === 'object' && data.branch !== null
        ? data.branch._id || data.branch.id
        : data.branch || '';

    return {
      name: data.name || '',
      branch: branchVal,
      category: data.category || 'general',
      price: typeof data.price === 'number' ? data.price : Number(data.price) || 0,
      duration: typeof data.duration === 'number' ? data.duration : Number(data.duration) || 30,
      description: data.description || '',
    };
  }, [data]);

  const methods = useForm({
    resolver: yupResolver(ServiceSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    control,
    formState: { errors },
  } = methods;

  useEffect(() => {
    reset(defaultValues);
  }, [data, defaultValues, reset]);

  const onSubmit = handleSubmit(async (formValues) => {
    try {
      setLoading(true);

      const payload = {
        name: formValues.name.trim(),
        branch: formValues.branch,
        category: formValues.category || 'general',
        price: Number(formValues.price),
        duration: Number(formValues.duration || 30),
        description: formValues.description || '',
      };

      if (data && (data._id || data.id)) {
        await ServiceApiEndpoints.editService({
          _id: data._id || data.id,
          ...payload,
        });
        enqueueSnackbar(
          t('services.toast.service_updated_toast') || 'Service updated successfully'
        );
      } else {
        await ServiceApiEndpoints.createService(payload);
        enqueueSnackbar(
          t('services.toast.service_created_toast') || 'Service created successfully'
        );
      }

      queryClient.invalidateQueries({ queryKey: ['all-services'] });
      queryClient.invalidateQueries({ queryKey: ['service-details'] });

      handleClose();
    } catch (error) {
      const errorMsg =
        error?.response?.data?.message ||
        error?.message ||
        t('common.toast_err') ||
        'Something went wrong';
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  });

  return {
    t,
    loading,
    methods,
    control,
    errors,
    branchOptions,
    categoryOptions,
    onSubmit,
  };
}
