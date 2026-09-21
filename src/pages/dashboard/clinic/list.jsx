import { Helmet } from 'react-helmet-async';
import { Navigate } from 'react-router-dom';

import ClinicsView from '@/sections/clinic/clinics-view';
import { useTranslate } from 'src/locales';
import { useAuthContext } from 'src/auth/hooks';
import { paths } from 'src/routes/paths';
import { LoadingScreen } from 'src/components/loading-screen';

// ----------------------------------------------------------------------

export default function ClinicListPage() {
  const { t } = useTranslate();
  const { user, loading  } = useAuthContext();

  if (loading) {
    return <LoadingScreen />;
  }

  const userRole = user?.data?.role ? String(user?.data?.role).toLowerCase() : '';
  const isSuperAdmin = userRole === 'superadmin';


  if (!isSuperAdmin) {
    return <Navigate to={paths.dashboard.clinics.settings} replace />;
  }

  return (
    <>
      <Helmet>
        <title>{t('pages.clinic_list_title')}</title>
      </Helmet>

      <ClinicsView />
    </>
  );
}
