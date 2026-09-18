import { useAuthContext } from '@/auth/hooks';
import { permissions, PERMISSIONS_MATRIX } from '@/constants/permissions';

export const usePermission = (featureName) => {
  const { user } = useAuthContext();

  const userRole = user?.role ? String(user.role).toLowerCase() : '';
  const matrix = permissions || PERMISSIONS_MATRIX;

  if (!userRole || !matrix || !matrix[userRole]) {
    return {
      permissions: {},
      haveAccess: () => false,
    };
  }

  const featurePermissions = matrix[userRole][featureName] || {};

  const haveAccess = (actionKey) => {
    if (Array.isArray(actionKey)) {
      return actionKey.some((act) => Boolean(featurePermissions[act]));
    }
    const codename = featurePermissions[actionKey];
    return Boolean(codename);
  };

  return {
    permissions: featurePermissions,
    haveAccess,
  };
};

export const useFeaturePermissions = usePermission;
