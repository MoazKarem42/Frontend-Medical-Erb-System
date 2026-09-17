import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';
import { useTranslate } from 'src/locales';

import DoctorDetailsView from 'src/sections/doctor/doctor-details-view';

// ----------------------------------------------------------------------

export default function DoctorViewPage() {
  const { t } = useTranslate();
  const params = useParams();

  const { id } = params;

  return (
    <>
      <Helmet>
        <title>{t('pages.doctor_details_title') || 'Doctor Details'} | Clinic ERP</title>
      </Helmet>

      <DoctorDetailsView id={id} />
    </>
  );
}
