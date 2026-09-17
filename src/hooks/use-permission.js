import { useAuthContext } from '@/auth/hooks';
import { PERMISSIONS_MATRIX } from '@/constants/permissions';

export const useFeaturePermissions = (featureName) => {
  const { user } = useAuthContext();

  const userRole = user?.role ? String(user.role).toLowerCase() : '';

  if (!userRole || !PERMISSIONS_MATRIX[userRole]) {
    return {
      permissions: {},
      haveAccess: () => false,
    };
  }

  const featurePermissions = PERMISSIONS_MATRIX[userRole][featureName] || {};

  const haveAccess = (actionKey) => {
    const codename = featurePermissions[actionKey];
    return Boolean(codename);
  };

  return {
    permissions: featurePermissions,
    haveAccess,
  };
};
