import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

import AppointmentsView from 'src/sections/appointment/appointments-view';

// ----------------------------------------------------------------------

export default function AppointmentListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.appointment_list_title')}</title>
      </Helmet>

      <AppointmentsView />
    </>
  );
}
