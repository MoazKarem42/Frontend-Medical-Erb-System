import { useAuthContext } from '@/auth/hooks';
import { paths } from '@/routes/paths';
import { Navigate } from 'react-router-dom';

const TENANT_FEATURE_FLAGS = [
  'enable_call_agent',
  'enable_lead_scrapper',
  'enable_content_publish',
  'enable_ads_management',
  'enable_accounting_invoicing',
];

/**
 * Guards routes based on tenant feature flags.
 * Redirects to dashboard when the required feature is disabled for the tenant.
 *
 * @param {typeof TENANT_FEATURE_FLAGS[number]} feature - The tenant feature flag to check
 * @param {React.ReactNode} children - The child components to render when feature is enabled
 */
function TenantFeatureRoute({ feature, children }) {
  const { user } = useAuthContext();
  const tenantFeatures = user?.tenantFeatures;

  const isFeatureEnabled =
    TENANT_FEATURE_FLAGS.includes(feature) && tenantFeatures?.[feature] === true;

  // If tenant features haven't loaded yet, allow through (will re-check when loaded)
  if (!tenantFeatures && user) {
    return <>{children}</>;
  }

  // TODO: Uncomment this 
  if (!isFeatureEnabled) {
    return <Navigate to={paths.dashboard.root} replace />;
  }

  return <>{children}</>;
}

export default TenantFeatureRoute;
