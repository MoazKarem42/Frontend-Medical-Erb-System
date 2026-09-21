import { Helmet } from 'react-helmet-async';
import { Navigate } from 'react-router-dom';

import { useTranslate } from 'src/locales';
import { useAuthContext } from 'src/auth/hooks';
import { paths } from 'src/routes/paths';
import { LoadingScreen } from 'src/components/loading-screen';
import ClinicSettingsView from 'src/sections/clinic/clinic-settings-view';

// ----------------------------------------------------------------------

export default function ClinicSettingsPage() {
  const { t } = useTranslate();
  const { user, loading } = useAuthContext();

  if (loading) {
    return <LoadingScreen />;
  }

  const userRole = user?.data?.role ? String(user?.data?.role).toLowerCase() : '';
  const isSuperAdmin = userRole === 'superadmin';

  if (isSuperAdmin) {
    return <Navigate to={paths.dashboard.clinics.root} replace />;
  }

  return (
    <>
      <Helmet>
        <title>{t('pages.clinic_settings_title') || 'Dashboard: Clinic Settings'}</title>
      </Helmet>

      <ClinicSettingsView />
    </>
  );
}
