import i18next from 'i18next';
import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { useTranslate } from 'src/locales';
import { useGetServiceById } from 'src/services/service/queries';

import { LoadingScreen } from 'src/components/loading-screen';

import ServicesView from 'src/sections/service/services-view';

// ----------------------------------------------------------------------

export default function ServiceViewPage() {
  const { t } = useTranslate();
  const params = useParams();

  const { id } = params;

  const { isLoading, data: serviceData } = useGetServiceById(i18next.language, id, true);

  return (
    <>
      <Helmet>
        <title>{t('pages.service_details_title')}</title>
      </Helmet>
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <ServicesView serviceData={serviceData?.data || serviceData} />
      )}
    </>
  );
}
