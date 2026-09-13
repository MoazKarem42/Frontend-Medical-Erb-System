import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

import HomeDashboardView from 'src/sections/home-dashboard/home-dashboard-view';

// ----------------------------------------------------------------------

export default function HomeDashboardPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.home_dashboard_title') || 'Dashboard: Overview'}</title>
      </Helmet>

      <HomeDashboardView />
    </>
  );
}
