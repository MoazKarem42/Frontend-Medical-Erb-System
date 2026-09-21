import { useAuthContext } from '@/auth/hooks';
import { permissions } from '@/constants/permissions';

export const usePermission = (featureName) => {
  const { user } = useAuthContext();

  const userRole = user?.data?.role ? String(user?.data?.role).toLowerCase() : '';

  if (!userRole || !permissions[userRole]) {
    return {
      permissions: {},
      haveAccess: () => false,
    };
  }

  const featurePermissions = permissions[userRole][featureName] || {};

  const haveAccess = (actionKey) => {
    const codename = featurePermissions[actionKey];
    return Boolean(codename);
  };

  return {
    permissions: featurePermissions,
    haveAccess,
  };
};
