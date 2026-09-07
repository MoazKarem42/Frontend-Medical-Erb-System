import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

import { setServerErrors } from 'src/helpers';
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

  const NewProductSchema = useMemo(
    () =>
      Yup.object().shape({
        password: Yup.string()
          .required(t('common.required_field'))
          .min(8, t('common.password_min_length')),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(NewProductSchema),
  });

  const { handleSubmit, reset, setError } = methods;

  useEffect(() => {
    if (data?.username) {
      reset(data);
    }
  }, [reset, data?.username]);

  const onSubmit = handleSubmit((formValues) => {
    setLoading(true);
    UserApiEndpoints.changeUserPassword(`change-user-password-${data.id}`, {
      new_password: formValues.password,
      user_id: data.id,
    })
      .then((res) => {
        enqueueSnackbar(t('users.password_popup.changed_successfully'));
        handleClose();
      })
      .catch((error) => {
        if (error?.response?.data?.error) {
          enqueueSnackbar(error?.response?.data?.error, { variant: 'error' });
          return;
        } else {
          const responseErrors = error.response.data;
          setServerErrors(responseErrors, setError);
          enqueueSnackbar(t('common.check_form_fields'), { variant: 'error' });
          return;
        }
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
    onSubmit,
  };
}
