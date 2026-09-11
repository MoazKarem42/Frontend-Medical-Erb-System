import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

import ServicesView from 'src/sections/service/services-view';

// ----------------------------------------------------------------------

export default function ServiceListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.service_list_title')}</title>
      </Helmet>

      <ServicesView />
    </>
  );
}
