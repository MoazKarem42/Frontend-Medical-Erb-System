import { useCallback, useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSnackbar } from 'notistack';

import { useTranslate } from 'src/locales';
import ClinicApiEndpoints from 'src/services/clinic/api';
import { queryClient } from 'src/utils/react-query';

export default function useClinicCreateEditPopup({ handleClose, open, data }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const ClinicSchema = useMemo(
    () =>
      Yup.object().shape({
        name: Yup.string()
          .required(t('common.required_field'))
          .min(2, t('common.min_2_chars') || 'Must be at least 2 characters')
          .max(100, t('common.max_100_chars') || 'Must be at most 100 characters'),
        phone: Yup.string()
          .nullable()
          .notRequired()
          .test(
            'egyptian-phone',
            t('clinics.form.phone_invalid') || 'Invalid Egyptian phone format',
            (value) => {
              if (!value) return true;
              return /^01[0125][0-9]{8}$/.test(value);
            }
          ),
        email: Yup.string()
          .nullable()
          .notRequired()
          .test('valid-email', t('common.email_invalid') || 'Invalid email format', (value) => {
            if (!value) return true;
            return Yup.string().email().isValidSync(value);
          }),
        taxNumber: Yup.string().nullable().notRequired(),
        logo: Yup.mixed().nullable().notRequired(),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(ClinicSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      taxNumber: '',
      logo: null,
    },
  });

  const {
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = methods;

  const logoValue = watch('logo');

  const logoPreview = useMemo(() => {
    if (!logoValue) return null;
    if (typeof logoValue === 'string') return logoValue;
    if (logoValue instanceof File || logoValue instanceof Blob) {
      return logoValue.preview || URL.createObjectURL(logoValue);
    }
    return logoValue?.preview || null;
  }, [logoValue]);

  const handleDropLogo = useCallback(
    (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        const newFile = Object.assign(file, {
          preview: URL.createObjectURL(file),
        });
        setValue('logo', newFile, { shouldValidate: true });
      }
    },
    [setValue]
  );

  const handleRemoveLogo = useCallback(() => {
    setValue('logo', null, { shouldValidate: true });
  }, [setValue]);

  useEffect(() => {
    if (open) {
      if (data && (data._id || data.id)) {
        reset({
          name: data.name || '',
          phone: data.phone || '',
          email: data.email || '',
          taxNumber: data.taxNumber || '',
          logo: data.logo || null,
        });
      } else {
        reset({
          name: '',
          phone: '',
          email: '',
          taxNumber: '',
          logo: null,
        });
      }
    }
  }, [open, data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    setLoading(true);

    const clinicId = data?._id || data?.id;

    const formData = new FormData();
    formData.append('name', formValues.name);

    if (formValues.phone) {
      formData.append('phone', formValues.phone);
    }
    if (formValues.email) {
      formData.append('email', formValues.email);
    }
    if (formValues.taxNumber) {
      formData.append('taxNumber', formValues.taxNumber);
    }

    if (formValues.logo instanceof File || formValues.logo instanceof Blob) {
      formData.append('logo', formValues.logo);
    } else if (typeof formValues.logo === 'string' && formValues.logo) {
      formData.append('logo', formValues.logo);
    }

    if (data) {
      formData.append('_id', clinicId);
    }

    (data
      ? ClinicApiEndpoints.editClinic(formData)
      : ClinicApiEndpoints.createClinic(formData)
    )
      .then(() => {
        enqueueSnackbar(
          data
            ? t('clinics.form.clinic_updated_successfully')
            : t('clinics.form.clinic_created_successfully')
        );
        handleClose();
        queryClient.invalidateQueries({ queryKey: ['all-clinics'] });
      })
      .catch((error) => {
        const errorMsg = error?.response?.data?.message || error?.message || t('common.toast_err');
        enqueueSnackbar(errorMsg, { variant: 'error' });
      })
      .finally(() => {
        setLoading(false);
      });
  });

  return {
    t,
    loading,
    methods,
    errors,
    logoPreview,
    handleDropLogo,
    handleRemoveLogo,
    onSubmit,
  };
}
