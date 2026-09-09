import i18next from 'i18next';
import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { useTranslate } from 'src/locales';
import { useGetDoctorById } from 'src/services/doctor/queries';

import { LoadingScreen } from 'src/components/loading-screen';

import DoctorsView from 'src/sections/doctor/doctors-view';

// ----------------------------------------------------------------------

export default function DoctorViewPage() {
  const { t } = useTranslate();
  const params = useParams();

  const { id } = params;

  const { isLoading, data: doctorData } = useGetDoctorById(i18next.language, id, true);

  return (
    <>
      <Helmet>
        <title>{t('pages.doctor_details_title')}</title>
      </Helmet>
      {isLoading ? <LoadingScreen /> : <DoctorsView doctorData={doctorData?.data || doctorData} />}
    </>
  );
}
