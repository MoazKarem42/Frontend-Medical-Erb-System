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

export default function useUserCreateEditPopup({ handleClose, open, data }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const password = useBoolean();

  const UserSchema = useMemo(
    () =>
      Yup.object().shape({
        name: Yup.string().required(t('common.required_field')),
        email: Yup.string().required(t('common.email_required')).email(t('common.email_invalid')),
        phone: Yup.string().required(t('common.required_field')),
        role: Yup.string().required(t('common.required_field')),
        ...(!data && {
          password: Yup.string()
            .required(t('common.required_field'))
            .min(6, t('common.password_min_length')),
        }),
      }),
    [data, t]
  );

  const methods = useForm({
    resolver: yupResolver(UserSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      role: '',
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
        });
      } else {
        reset({
          name: '',
          email: '',
          phone: '',
          password: '',
          role: '',
        });
      }
    }
  }, [open, data, reset]);

  useEffect(() => {
    if (data && data._id) {
      reset({
        name: data.name || '',
        email: data.email || '',
        phone: data.phone || '',
        role: data.role || 'doctor',
      });
    }
  }, [reset, data]);

  const roleOptions = useMemo(() => ROLES, []);

  const onSubmit = handleSubmit((formValues) => {
    setLoading(true);

    const userId = data?._id || data?.id;

    (data
      ? UserApiEndpoints.editUser({
          _id: userId,
          name: formValues.name,
          email: formValues.email,
          phone: formValues.phone,
          role: formValues.role,
        })
      : UserApiEndpoints.createUser({
          name: formValues.name,
          email: formValues.email,
          phone: formValues.phone,
          password: formValues.password,
          role: formValues.role,
        })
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
    errors,
    onSubmit,
  };
}
