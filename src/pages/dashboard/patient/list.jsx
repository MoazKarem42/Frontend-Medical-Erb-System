import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

import PatientsView from 'src/sections/patient/patients-view';

// ----------------------------------------------------------------------

export default function PatientListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.patient_list_title')}</title>
      </Helmet>

      <PatientsView />
    </>
  );
}
