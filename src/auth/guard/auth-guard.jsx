import PropTypes from 'prop-types';
import { Navigate } from 'react-router';

import { paths } from 'src/routes/paths';

import { SplashScreen } from 'src/components/loading-screen';

import { useAuthContext } from '../hooks';

// ----------------------------------------------------------------------

const loginPaths = {
  jwt: paths.auth.jwt.login,
};

// ----------------------------------------------------------------------

export default function AuthGuard({ children }) {
  const { loading } = useAuthContext();

  return <>{loading ? <SplashScreen /> : <Container> {children}</Container>}</>;
}

AuthGuard.propTypes = {
  children: PropTypes.node,
};

// ----------------------------------------------------------------------

function Container({ children }) {
  const auth = localStorage.getItem('token');
  if (!auth || auth === 'null') {
    return <Navigate to={loginPaths.jwt} replace />;
  }

  return <>{children}</>;
}

Container.propTypes = {
  children: PropTypes.node,
};
