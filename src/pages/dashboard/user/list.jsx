// import UsersView from '@/sections/user/users-view';
import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

// ----------------------------------------------------------------------

export default function UserListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.user_list_title')}</title>
      </Helmet>
test start 
      {/* <UsersView /> */}
    </>
  );
}
