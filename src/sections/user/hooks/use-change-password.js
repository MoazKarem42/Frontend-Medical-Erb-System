import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

import { useBoolean } from 'src/hooks/use-boolean';
import { useSnackbar } from 'notistack';
import { useEffect, useMemo, useState } from 'react';
import { useTranslate } from 'src/locales';
import UserApiEndpoints from 'src/services/user/api';

export default function useChangeUserPasswordPopup({ handleClose, data }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const password = useBoolean();

  const PasswordSchema = useMemo(
    () =>
      Yup.object().shape({
        password: Yup.string()
          .required(t('common.required_field'))
          .min(6, t('common.password_min_length')),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(PasswordSchema),
    defaultValues: {
      password: '',
    },
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    if (!data) {
      reset({
        password: '',
      });
    }
  }, [reset, data]);

  const onSubmit = handleSubmit(async (formValues) => {
    setLoading(true);

    try {
      const userId = data?._id || data?.id;

      await UserApiEndpoints.changePassword({
        _id: userId,
        password: formValues.password,
      });

      enqueueSnackbar(t('users.password_popup.changed_successfully'), { variant: 'success' });
      handleClose();
    } catch (error) {
      const errorMsg = error?.response?.data?.message || error?.message || t('common.toast_err');
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  });

  return {
    t,
    loading,
    password,
    methods,
    onSubmit,
  };
}