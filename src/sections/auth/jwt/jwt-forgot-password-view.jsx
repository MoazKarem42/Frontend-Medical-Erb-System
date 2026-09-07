import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { RouterLink } from 'src/routes/components';
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { setServerErrors } from 'src/helpers';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import Iconify from 'src/components/iconify';
import {
  buttonStyles,
  formStackStyles,
  loginLinkStyles,
  LogoContainer,
  LogoImage,
  LogoText,
  returnToLoginStyles,
  Subtitle,
  successIconColor,
  successIconContainerStyles,
  successIconStyles,
  successStackStyles,
  Title,
} from './index';
import AuthApiEndpoints from '@/services/auth/api';
import { useSnackbar } from 'notistack';
import { useTranslate } from '@/locales';

export default function JwtForgotPasswordView() {
  const { t } = useTranslate();
  const p = 'auth.forgot_password';

  const theme = useTheme();
  const [errorMsg, setErrorMsg] = useState('');
  const { enqueueSnackbar } = useSnackbar();
  const Schema = Yup.object().shape({
    email: Yup.string()
      .required(t(`${p}.errors.email_required`))
      .email(t(`${p}.errors.invalid_email`)),
  });

  const methods = useForm({
    resolver: yupResolver(Schema),
  });

  const { handleSubmit, setError } = methods;

  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const onSubmit = handleSubmit((formValues) => {
    setLoading(true);

    AuthApiEndpoints.forgetPassword(formValues)
      .then(() => {
        enqueueSnackbar(t(`${p}.toast.otp_sent_successfully`));

        router.push(paths.auth.jwt.otp);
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

        <Button type="submit" fullWidth variant="contained" size="small" sx={buttonStyles(theme)}>
          {t(`${p}.submit`)}
        </Button>

        <Box sx={returnToLoginStyles}>
          <Typography variant="body2">
            {t(`${p}.return_to`)}{' '}
            <Typography
              component={RouterLink}
              href={paths.auth.jwt.login}
              variant="body2"
              color="primary"
              sx={loginLinkStyles}
            >
              {t(`${p}.login_link`)}
            </Typography>
          </Typography>
        </Box>
      </Stack>
    </FormProvider>
  );
}
