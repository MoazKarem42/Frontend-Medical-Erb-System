import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

import { useBoolean } from 'src/hooks/use-boolean';
import { useSnackbar } from 'notistack';
import { useEffect, useMemo, useState } from 'react';

import UserApiEndpoints from 'src/services/user/api';
import { queryClient } from 'src/utils/react-query';
import { useTranslate } from 'src/locales';
import { ROLES } from '@/constants/helpers';
import { useAuthContext } from 'src/auth/hooks';
import { useGetAllClinics } from '@/services/clinic/queries';

export default function useUserCreateEditPopup({ handleClose, open, data, isSuperAdmin }) {
  const { t } = useTranslate();
  const { clinicId } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const password = useBoolean();

  const { data: clinicsData } = useGetAllClinics({ enabled: isSuperAdmin });

  const clinicOptions = useMemo(() => {
    if (!isSuperAdmin || !clinicsData) return [];
    return clinicsData.map((clinic) => ({
      label: clinic.name,
      value: clinic._id,
    }));
  }, [isSuperAdmin, clinicsData]);

  const roleOptions = useMemo(() => {
    if (isSuperAdmin) {
      return [{ label: 'Super Admin', value: 'superadmin' }, ...ROLES];
    }
    return ROLES;
  }, [isSuperAdmin]);

  const UserSchema = useMemo(
    () =>
      Yup.object().shape({
        name: Yup.string().required(t('common.required_field')),
        email: Yup.string().required(t('common.email_required')).email(t('common.email_invalid')),
        phone: Yup.string().required(t('common.required_field')),
        role: Yup.string().required(t('common.required_field')),
        // لو superadmin لازم يختار clinic
        ...(isSuperAdmin && {
          clinicId: Yup.string().required(t('common.required_field')),
        }),
        ...(!data && {
          password: Yup.string()
            .required(t('common.required_field'))
            .min(6, t('common.password_min_length')),
        }),
      }),
    [data, t, isSuperAdmin]
  );

  const methods = useForm({
    resolver: yupResolver(UserSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      role: '',
      clinicId: '',
    },
  });

  const {
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;

  useEffect(() => {
    if (open) {
      if (data && (data._id || data.id)) {
        reset({
          name: data.name || '',
          email: data.email || '',
          phone: data.phone || '',
          role: data.role || '',
          clinicId: data.clinicId || '',
        });
      } else {
        reset({
          name: '',
          email: '',
          phone: '',
          password: '',
          role: '',
          clinicId: '',
        });
      }
    }
  }, [open, data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    setLoading(true);

    const userId = data?._id || data?.id;

    // لو مش superadmin الـ clinicId هيتبعت تلقائي من الـ backend
    // لو superadmin هيتبعت من الـ form
    const payload = {
      name: formValues.name,
      email: formValues.email,
      phone: formValues.phone,
      role: formValues.role,
      ...(isSuperAdmin && { clinicId: formValues.clinicId }),
    };

    (data
      ? UserApiEndpoints.editUser({ _id: userId, ...payload })
      : UserApiEndpoints.createUser({ ...payload, password: formValues.password })
    )
      .then(() => {
        enqueueSnackbar(
          data
            ? t('users.form.user_updated_successfully')
            : t('users.form.user_created_successfully')
        );
        handleClose();
        queryClient.invalidateQueries({ queryKey: ['all-users'] });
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
    password,
    methods,
    roleOptions,
    clinicOptions,
    errors,
    onSubmit,
  };
}