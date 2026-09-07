import { useTranslate } from '@/locales';
import { Helmet } from 'react-helmet-async';
import ForgotPasswordView from 'src/sections/auth/jwt/jwt-forgot-password-view';

export default function ForgetPassword() {
  const { t } = useTranslate();
  const p = 'auth.forgot_password';
  return (
    <>
      <Helmet>
        <title> {t(`${p}.page_title`)}</title>
      </Helmet>
      <ForgotPasswordView />
    </>
  );
}
