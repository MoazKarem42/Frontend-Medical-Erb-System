import i18next from 'i18next';
import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { useTranslate } from 'src/locales';
import { useGetAppointmentById } from 'src/services/appointment/queries';

import { LoadingScreen } from 'src/components/loading-screen';

import AppointmentsView from 'src/sections/appointment/appointments-view';

// ----------------------------------------------------------------------

export default function AppointmentViewPage() {
  const { t } = useTranslate();
  const params = useParams();

  const { id } = params;

  const { isLoading, data: appointmentData } = useGetAppointmentById(i18next.language, id, true);

  return (
    <>
      <Helmet>
        <title>{t('pages.appointment_details_title')}</title>
      </Helmet>
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <AppointmentsView appointmentData={appointmentData?.data || appointmentData} />
      )}
    </>
  );
}
