import { useTranslate } from '@/locales';
import JwtChangePasswordView from '@/sections/auth/jwt/change-password';
import { Helmet } from 'react-helmet-async';

export default function ChangePassword() {
  const { t } = useTranslate();
  const p = 'auth.change_password';
  return (
    <>
      <Helmet>
        <title> {t(`${p}.page_title`)}</title>
      </Helmet>
      <JwtChangePasswordView />
    </>
  );
}
