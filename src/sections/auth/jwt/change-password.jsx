import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import Iconify from 'src/components/iconify';
import { useRouter } from 'src/routes/hooks';
import {
  buttonStyles,
  formStackStyles,
  LogoContainer,
  LogoImage,
  LogoText,
  Subtitle,
  Title,
} from './index';
import AuthApiEndpoints from '@/services/auth/api';
import { useSnackbar } from 'notistack';
import { Path } from '@react-pdf/renderer';
import { paths } from '@/routes/paths';
import { useBoolean } from '@/hooks/use-boolean';
import { IconButton } from '@mui/material';
import { setServerErrors } from 'src/helpers';
import { useTranslate } from '@/locales';

export default function JwtChangePasswordView() {
  const { t } = useTranslate();
  const p = 'auth.change_password';

  const theme = useTheme();
  const [errorMsg, setErrorMsg] = useState('');

  const Schema = Yup.object().shape({
    password: Yup.string().required(t(`${p}.errors.password_required`)),

    confirm_password: Yup.string()
      .oneOf([Yup.ref('password'), null], t(`${p}.errors.passwords_must_match`))
      .required(t(`${p}.errors.confirm_password_required`)),
  });

  const methods = useForm({
    resolver: yupResolver(Schema),
  });

  const { handleSubmit, setError } = methods;
  const { enqueueSnackbar } = useSnackbar();
  const password = useBoolean();
  const confirmPassword = useBoolean();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const onSubmit = handleSubmit((formValues) => {
    setLoading(true);
    AuthApiEndpoints.changePasswordOtp(formValues)
      .then(() => {
        enqueueSnackbar(t(`${p}.toast.password_changed_successfully`));

        router.push(paths.dashboard.root);
      })
      .catch((error) => {
        if (error?.response?.data?.error) {
          enqueueSnackbar(error?.response?.data?.error, { variant: 'error' });
          return;
        } else {
          const responseErrors = error.response.data;
          setServerErrors(responseErrors, setError);
          enqueueSnackbar(t('common.toast_err'), { variant: 'error' });
          return;
        }
      })
      .finally(() => {
        setLoading(false);
      });
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Stack spacing={2} sx={formStackStyles}>
        <LogoContainer>
          <LogoImage />
          <LogoText>Lunixes</LogoText>
        </LogoContainer>

        <Title>{t(`${p}.title`)}</Title>
        <Subtitle>{t(`${p}.subtitle`)}</Subtitle>

        {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

        <RHFTextField
          name="password"
          label={t(`${p}.fields.password.label`)}
          type={password.value ? 'text' : 'password'}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:lock-outline" />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={password.onToggle} edge="end">
                  <Iconify icon={password.value ? 'eva:eye-outline' : 'eva:eye-off-outline'} />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <RHFTextField
          name="confirm_password"
          label={t(`${p}.fields.confirm_password.label`)}
          type={confirmPassword.value ? 'text' : 'password'}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:lock-outline" />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={confirmPassword.onToggle} edge="end">
                  <Iconify
                    icon={confirmPassword.value ? 'eva:eye-outline' : 'eva:eye-off-outline'}
                  />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Button type="submit" fullWidth variant="contained" size="small" sx={buttonStyles(theme)}>
          {t(`${p}.submit`)}
        </Button>
      </Stack>
    </FormProvider>
  );
}
