import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { useTranslate } from 'src/locales';

import PatientDetailsView from '@/sections/patient/patient-details-view'

// ----------------------------------------------------------------------

export default function PatientViewPage() {
  const { t } = useTranslate();
  const params = useParams();

  const { id } = params;

  return (
    <>
      <Helmet>
        <title>{t('pages.patient_details_title') || 'Patient Details'}</title>
      </Helmet>

      <PatientDetailsView id={id} />
    </>
  );
}
