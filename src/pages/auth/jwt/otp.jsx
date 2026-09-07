import { useTranslate } from '@/locales';
import JwtOtpView from '@/sections/auth/jwt/jwt-otp';
import { Helmet } from 'react-helmet-async';

export default function Otp() {
  const { t } = useTranslate();
  const p = 'auth.otp';
  return (
    <>
      <Helmet>
        <title> {t(`${p}.page_title`)}</title>
      </Helmet>
      <JwtOtpView />
    </>
  );
}
