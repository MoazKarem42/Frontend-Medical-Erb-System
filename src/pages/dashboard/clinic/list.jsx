import { Helmet } from 'react-helmet-async';

import ClinicsView from '@/sections/clinic/clinics-view';
import { useTranslate } from 'src/locales';

// ----------------------------------------------------------------------

export default function ClinicListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.clinic_list_title')}</title>
      </Helmet>

      <ClinicsView />
    </>
  );
}
