import { yupResolver } from '@hookform/resolvers/yup';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

import LoadingButton from '@mui/lab/LoadingButton';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';

import { useRouter, useSearchParams } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { useAuthContext } from 'src/auth/hooks';
import { PATH_AFTER_LOGIN } from 'src/config-global';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import Iconify from 'src/components/iconify';
import {
  LoginSubtitle,
  LoginTitle,
  LogoContainer,
  LogoImage,
  LogoText,
  headStackStyles,
  rememberMeBoxStyles,
  rememberMeContainerStyles,
} from './index';
import { Link } from 'react-router-dom';
import { Checkbox, Typography } from '@mui/material';
import { RouterLink } from '@/routes/components';
import { paths } from '@/routes/paths';
import { useTranslate } from '@/locales';

// ----------------------------------------------------------------------

export default function LoginForm({
  title,
  subtitle,
  showLogo = true,
  showTitle = true,
  showSubtitle = true,
  showRememberMe = true,
  showForgotPassword = true,
  onSuccess,
  onError,
  customFields = [],
  sx = {},
  ...other
}) {
  const { t } = useTranslate();
  const p = 'auth.login';

  const displayTitle = title || t(`${p}.title`);
  const displaySubtitle = subtitle || t(`${p}.subtitle`);

  const { login } = useAuthContext();
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState('');
  const searchParams = useSearchParams();
  const returnTo = searchParams.get('returnTo');

  const password = useBoolean();
  const rememberMe = useBoolean();

  const LoginSchema = Yup.object().shape({
    identifier: Yup.string().required(t(`${p}.errors.email_required`)),
    password: Yup.string().required(t(`${p}.errors.password_required`)),
  });

  const methods = useForm({
    resolver: yupResolver(LoginSchema),
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await login?.(data.identifier, data.password);

      if (onSuccess) {
        onSuccess(data);
      } else {
        router.push(returnTo || PATH_AFTER_LOGIN);
      }
      reset();
    } catch (error) {
      const errorMessage =
        typeof error === 'string' ? error : error?.response?.data?.error || error.message;

      setErrorMsg(errorMessage);

      if (onError) {
        onError(error, errorMessage);
      }

      // reset();
    }
  });

  const renderHead = (
    <Stack spacing={0.5} sx={headStackStyles}>
      {showLogo && (
        <LogoContainer>
          <LogoImage />
          <LogoText>Lunixes</LogoText>
        </LogoContainer>
      )}
      {showTitle && <LoginTitle>{displayTitle}</LoginTitle>}
      {showSubtitle && <LoginSubtitle>{displaySubtitle}</LoginSubtitle>}
    </Stack>
  );

  const renderForm = (
    <Stack spacing={2.5}>
      {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

      <RHFTextField
        name="identifier"
        label={t(`${p}.fields.email.label`)}
        placeholder={t(`${p}.fields.email.placeholder`)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Iconify icon="eva:person-outline" />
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

      {/* Custom fields */}
      {customFields.map((field, index) => (
        <RHFTextField
          key={index}
          name={field.name}
          label={field.label}
          placeholder={field.placeholder}
          type={field.type || 'text'}
          InputProps={field.InputProps}
          {...field.props}
        />
      ))}

      {showForgotPassword && (
        <Typography
          onClick={() => router.push(paths.auth.jwt.forgotPassword)}
          variant="body2"
          sx={{
            color: 'primary.main',
            cursor: 'pointer',
          }}
        >
          {t(`${p}.forgot_password`)}
        </Typography>
      )}

      <LoadingButton
        fullWidth
        color="primary"
        type="submit"
        variant="contained"
        loading={isSubmitting}
        sx={{ mb: 5 }}
      >
        {t(`${p}.submit`)}
      </LoadingButton>
    </Stack>
  );

  return (
    <Box sx={sx} {...other}>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        {renderHead}
        {renderForm}
      </FormProvider>
    </Box>
  );
}

LoginForm.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  showLogo: PropTypes.bool,
  showTitle: PropTypes.bool,
  showSubtitle: PropTypes.bool,
  showRememberMe: PropTypes.bool,
  showForgotPassword: PropTypes.bool,
  onSuccess: PropTypes.func,
  onError: PropTypes.func,
  customFields: PropTypes.array,
  sx: PropTypes.object,
};