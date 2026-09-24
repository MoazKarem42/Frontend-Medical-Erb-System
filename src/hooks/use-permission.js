import { useAuthContext } from '@/auth/hooks';
import { permissions } from '@/constants/permissions';

const FEATURE_ALIASES = {
  appointment: 'appointments',
  appointments: 'appointments',
  prescription: 'prescriptions',
  prescriptions: 'prescriptions',
  doctor: 'doctors',
  doctors: 'doctors',
  patient: 'patients',
  patients: 'patients',
  branch: 'branches',
  branches: 'branches',
  clinic: 'clinics',
  clinics: 'clinics',
  user: 'users',
  users: 'users',
  'medical-record': 'medicalRecords',
  'medical-records': 'medicalRecords',
  medical_records: 'medicalRecords',
  medicalrecord: 'medicalRecords',
  medicalrecords: 'medicalRecords',
  medicalRecords: 'medicalRecords',
  reminder: 'reminders',
  reminders: 'reminders',
  service: 'services',
  services: 'services',
  invoice: 'invoices',
  invoices: 'invoices',
  payment: 'payments',
  payments: 'payments',
  expense: 'expenses',
  expenses: 'expenses',
};

const ACTION_ALIASES = {
  update: 'edit',
  modify: 'edit',
  details: 'viewDetails',
  read: 'view',
  remove: 'delete',
  destroy: 'delete',
};

export const usePermission = (featureName) => {
  const { user } = useAuthContext();

  const userRole = user?.data?.role
    ? String(user?.data?.role).toLowerCase()
    : user?.role
    ? String(user?.role).toLowerCase()
    : '';

  // Superadmin Bypass: The superadmin role must bypass all permission checks and have full access to everything across all features.
  if (userRole === 'superadmin') {
    return {
      permissions: new Proxy({}, { get: () => true }),
      haveAccess: () => true,
      isSuperAdmin: true,
      role: 'superadmin',
    };
  }

  if (!userRole || !permissions[userRole]) {
    return {
      permissions: {},
      haveAccess: () => false,
      isSuperAdmin: false,
      role: userRole,
    };
  }

  const rolePermissions = permissions[userRole] || {};
  const normalizedFeature = FEATURE_ALIASES[featureName] || featureName;
  const featurePermissions =
    rolePermissions[normalizedFeature] || rolePermissions[featureName] || {};

  const haveAccess = (actionKey) => {
    // If no actionKey provided, check if user can view or has any permission in this feature
    if (!actionKey) {
      return Boolean(
        featurePermissions.view ||
          featurePermissions.viewSettings ||
          Object.keys(featurePermissions).length > 0
      );
    }

    if (Array.isArray(actionKey)) {
      return actionKey.some((act) => haveAccess(act));
    }

    const normalizedAction = ACTION_ALIASES[actionKey] || actionKey;
    const codename =
      featurePermissions[actionKey] || featurePermissions[normalizedAction];

    return Boolean(codename);
  };

  return {
    permissions: featurePermissions,
    haveAccess,
    isSuperAdmin: false,
    role: userRole,
  };
};

export default usePermission;
