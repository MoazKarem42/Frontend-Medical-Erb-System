import { useAuthContext } from "@/auth/hooks";

export const usePermission = () => {
   
    const { user } = useAuthContext();

    const userPermissions = user?.userPermissionsList;


    const haveAccess = permission => {
      if (userPermissions && userPermissions.length > 0) {
        return userPermissions?.some(p => p.codename === permission);
      }
      return false;
    };
  
    return { haveAccess };
  };