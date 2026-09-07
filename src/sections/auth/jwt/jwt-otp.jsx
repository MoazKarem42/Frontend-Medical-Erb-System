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
import { setServerErrors } from 'src/helpers';
import Cookies from 'js-cookie';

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
import { paths } from '@/routes/paths';
import { useAuthContext } from '@/auth/hooks';
import { useTranslate } from '@/locales';

export default function JwtOtpView() {
  const { t } = useTranslate();
  const p = 'auth.otp';

  const theme = useTheme();
  const [errorMsg, setErrorMsg] = useState('');

  const Schema = Yup.object().shape({
    email: Yup.string()
      .required(t(`${p}.errors.email_required`))
      .email(t(`${p}.errors.invalid_email`)),
    otp: Yup.string().required(t(`${p}.errors.otp_required`)),
  });

  const methods = useForm({
    resolver: yupResolver(Schema),
  });

  const { handleSubmit, setError } = methods;
  const { enqueueSnackbar } = useSnackbar();
  const { login } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const onSubmit = handleSubmit(async (formValues) => {
    setLoading(true);
    AuthApiEndpoints.addOtp(formValues)
      .then((res) => {
        enqueueSnackbar(t(`${p}.toast.otp_added_successfully`));
        Cookies.set('access_token', res.access);
        Cookies.set('refresh_token', res.refresh);
        localStorage.setItem('token', res.access);

        router.push(paths.auth.jwt.changePassword);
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
          name="email"
          label={t(`${p}.fields.email.label`)}
          placeholder={t(`${p}.fields.email.placeholder`)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:email-outline" />
              </InputAdornment>
            ),
          }}
        />

        <RHFTextField
          name="otp"
          label={t(`${p}.fields.otp.label`)}
          placeholder={t(`${p}.fields.otp.placeholder`)}
          type="number"
        />

        <Button type="submit" fullWidth variant="contained" size="small" sx={buttonStyles(theme)}>
          {t(`${p}.submit`)}
        </Button>
      </Stack>
    </FormProvider>
  );
}
