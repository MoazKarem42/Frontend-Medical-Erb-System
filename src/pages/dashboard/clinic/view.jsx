import i18next from 'i18next';
import { Helmet } from 'react-helmet-async';
import { LoadingScreen } from 'src/components/loading-screen';

import { useParams } from 'src/routes/hooks';

import ClinicsView from 'src/sections/clinic/clinics-view';
import { useGetClinicById } from 'src/services/clinic/queries';

// ----------------------------------------------------------------------

export default function ClinicViewPage() {
  const params = useParams();

  const { id } = params;

  const { isLoading, data: clinicData } = useGetClinicById(i18next.language, id, true);

  return (
    <>
      <Helmet>
        <title> Dashboard: Clinic Details</title>
      </Helmet>
      {isLoading ? <LoadingScreen /> : <ClinicsView clinicData={clinicData?.data || clinicData} />}
    </>
  );
}
