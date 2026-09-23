import PropTypes from 'prop-types';
import { Navigate } from 'react-router-dom';

import { paths } from '@/routes/paths';
import { usePermission } from '@/hooks/use-permission';

function PrivateRoute({ feature, action = 'view', children }) {
  const auth = localStorage.getItem('token');

  if (!auth || auth === 'null') {
    return <Navigate to={paths.auth.jwt.login} replace />;
  }

  const { haveAccess, isSuperAdmin } = usePermission(feature);

  // Superadmin bypasses all route permission checks
  if (isSuperAdmin) {
    return <>{children}</>;
  }

  if (feature) {
    const hasPermission = Array.isArray(action)
      ? action.some((act) => haveAccess(act))
      : haveAccess(action);

    if (!hasPermission) {
      return <Navigate to="/" replace />;
    }
  }

  return <>{children}</>;
}

PrivateRoute.propTypes = {
  feature: PropTypes.string,
  action: PropTypes.oneOfType([PropTypes.string, PropTypes.arrayOf(PropTypes.string)]),
  children: PropTypes.node.isRequired,
};

export default PrivateRoute;
