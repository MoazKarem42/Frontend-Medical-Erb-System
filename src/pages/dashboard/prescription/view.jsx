import i18next from 'i18next';
import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { useTranslate } from 'src/locales';
import { useGetPrescriptionById } from 'src/services/prescription/queries';

import { LoadingScreen } from 'src/components/loading-screen';

import PrescriptionsView from 'src/sections/prescription/prescriptions-view';

// ----------------------------------------------------------------------

export default function PrescriptionViewPage() {
  const { t } = useTranslate();
  const params = useParams();

  const { id } = params;

  const { isLoading, data: prescriptionData } = useGetPrescriptionById(i18next.language, id, true);

  return (
    <>
      <Helmet>
        <title>{t('pages.prescription_details_title')}</title>
      </Helmet>
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <PrescriptionsView prescriptionData={prescriptionData?.data || prescriptionData} />
      )}
    </>
  );
}
