import { Helmet } from 'react-helmet-async';

import BranchesView from '@/sections/branch/branches-view';
import { useTranslate } from 'src/locales';

// ----------------------------------------------------------------------

export default function BranchListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.branch_list_title')}</title>
      </Helmet>

      <BranchesView />
    </>
  );
}
