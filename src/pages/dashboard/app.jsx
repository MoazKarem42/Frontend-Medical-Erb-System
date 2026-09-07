import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';
import { OverviewAppView } from 'src/sections/overview/app/view';

// ----------------------------------------------------------------------

export default function OverviewAppPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.app_title')}</title>
      </Helmet>

      <OverviewAppView />
    </>
  );
}
