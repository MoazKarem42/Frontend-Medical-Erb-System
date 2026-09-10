import i18next from 'i18next';
import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { useTranslate } from 'src/locales';
import { useGetPatientById } from 'src/services/patient/queries';

import { LoadingScreen } from 'src/components/loading-screen';

import PatientsView from 'src/sections/patient/patients-view';

// ----------------------------------------------------------------------

export default function PatientViewPage() {
  const { t } = useTranslate();
  const params = useParams();

  const { id } = params;

  const { isLoading, data: patientData } = useGetPatientById(i18next.language, id, true);

  return (
    <>
      <Helmet>
        <title>{t('pages.patient_details_title')}</title>
      </Helmet>
      {isLoading ? <LoadingScreen /> : <PatientsView patientData={patientData?.data || patientData} />}
    </>
  );
}
