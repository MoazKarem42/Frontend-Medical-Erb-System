// import { permissions } from '@/constants/permissions';
// import { useGetUserAppearance } from '@/services/account-settings/queries';
// import { usePermission } from './use-permission';
// import i18next from 'i18next';

// export function useUserAppearance() {
//   const { haveAccess  } = usePermission();

//   const canViewUser = haveAccess(permissions.users.view);

//   const { data: appearanceData, isLoading } = useGetUserAppearance(i18next.language, canViewUser, {
//     key: 'user-appearance',
//   });

//   return {
//     appearanceData,
//     isLoading,
//     canViewUser,
//   };
// }
