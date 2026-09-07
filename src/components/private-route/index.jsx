// PrivateRoute.tsx
import { useAuthContext } from '@/auth/hooks';
import { usePermission } from '@/hooks/use-permission';
import { paths } from '@/routes/paths';
import { Navigate } from 'react-router-dom';

function PrivateRoute({ permission, children }) {
  const auth = localStorage.getItem('token');
  const { user } = useAuthContext();

  const userPermissions = user?.userPermissionsList;

  console.log('PrivateRoute permission', permission)

  // Optional: If you're checking permissions
  const { haveAccess } = usePermission();

  const hasRequiredPermission = Array.isArray(permission)
    ? permission.some((perm) => haveAccess(perm))
    : permission
    ? haveAccess(permission)
    : true;

  if (permission && !hasRequiredPermission && userPermissions) {
    return <Navigate to="/" />;
  }

  if (!auth || auth === 'null') {
    return <Navigate to={paths.auth.jwt.login} replace />;
  }

  return <>{children}</>;
}

export default PrivateRoute;
