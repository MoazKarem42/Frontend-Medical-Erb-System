import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

import DoctorsView from 'src/sections/doctor/doctors-view';

// ----------------------------------------------------------------------

export default function DoctorListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.doctor_list_title')}</title>
      </Helmet>

      <DoctorsView />
    </>
  );
}
