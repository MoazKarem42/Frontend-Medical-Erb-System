import { useAuthContext } from '@/auth/hooks';
import { useFeaturePermissions } from '@/hooks/use-permission';
import { paths } from '@/routes/paths';
import { Navigate } from 'react-router-dom';

function PrivateRoute({ feature, action, children }) {
  const auth = localStorage.getItem('token');
  const { user } = useAuthContext();

  if (!auth || auth === 'null') {
    return <Navigate to={paths.auth.jwt.login} replace />;
  }

  const { haveAccess } = useFeaturePermissions(feature);

  if (feature && action) {
    const hasPermission = Array.isArray(action)
      ? action.some((act) => haveAccess(act))
      : haveAccess(action);

    if (!hasPermission) {
      return <Navigate to="/" replace />;
    }
  }

  return <>{children}</>;
}

export default PrivateRoute;
