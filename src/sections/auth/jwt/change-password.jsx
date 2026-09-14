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
import { paths } from '@/routes/paths';
import { useBoolean } from '@/hooks/use-boolean';
import { IconButton } from '@mui/material';
import { useTranslate } from '@/locales';

export default function JwtChangePasswordView() {
  const { t } = useTranslate();
  const p = 'auth.change_password';

  const theme = useTheme();
  const [errorMsg, setErrorMsg] = useState('');

  const Schema = Yup.object().shape({
    email: Yup.string()
      .required(t('auth.forgot_password.errors.email_required'))
      .email(t('auth.forgot_password.errors.invalid_email')),
    password: Yup.string().required(t(`${p}.errors.password_required`)),
  });

  const methods = useForm({
    resolver: yupResolver(Schema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { handleSubmit } = methods;
  const { enqueueSnackbar } = useSnackbar();
  const password = useBoolean();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit = handleSubmit(async (formValues) => {
    setLoading(true);
    setErrorMsg('');

    try {
      await AuthApiEndpoints.resetPassword({
        email: formValues.email,
        password: formValues.password,
      });

      enqueueSnackbar(t(`${p}.toast.password_changed_successfully`), { variant: 'success' });
      router.push(paths.auth.jwt.login);
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error.message || t('common.toast_err');
      setErrorMsg(errorMessage);
      enqueueSnackbar(errorMessage, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Stack spacing={2} sx={formStackStyles}>
        <LogoContainer>
          <LogoImage />
          <LogoText>MedFlow</LogoText>
        </LogoContainer>

        <Title>{t(`${p}.title`)}</Title>
        <Subtitle>{t(`${p}.subtitle`)}</Subtitle>

        {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

        <RHFTextField
          name="email"
          label={t('auth.forgot_password.fields.email.label')}
          placeholder={t('auth.forgot_password.fields.email.placeholder')}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:email-outline" />
              </InputAdornment>
            ),
          }}
        />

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

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="small"
          disabled={loading}
          sx={buttonStyles(theme)}
        >
          {t(`${p}.submit`)}
        </Button>
      </Stack>
    </FormProvider>
  );
}
