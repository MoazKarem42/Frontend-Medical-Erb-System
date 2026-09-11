import i18next from 'i18next';
import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { useTranslate } from 'src/locales';
import { useGetMedicalRecordById } from 'src/services/medical-record/queries';

import { LoadingScreen } from 'src/components/loading-screen';

import MedicalRecordsView from 'src/sections/medical-record/medical-records-view';

// ----------------------------------------------------------------------

export default function MedicalRecordViewPage() {
  const { t } = useTranslate();
  const params = useParams();

  const { id } = params;

  const { isLoading, data: recordData } = useGetMedicalRecordById(i18next.language, id, true);

  return (
    <>
      <Helmet>
        <title>{t('pages.medical_record_details_title')}</title>
      </Helmet>
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <MedicalRecordsView recordData={recordData?.data || recordData} />
      )}
    </>
  );
}
