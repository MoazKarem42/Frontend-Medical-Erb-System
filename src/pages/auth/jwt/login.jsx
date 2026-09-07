import { useTranslate } from '@/locales';
import { Helmet } from 'react-helmet-async';

import { JwtLoginView } from 'src/sections/auth/jwt';

// ----------------------------------------------------------------------

export default function LoginPage() {
  const {t} = useTranslate()
  return (
    <>
      <Helmet>
        <title> {t("auth.login.page_title")}</title>
      </Helmet>

      <JwtLoginView />
    </>
  );
}
