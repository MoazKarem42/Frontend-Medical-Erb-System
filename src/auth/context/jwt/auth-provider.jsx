import Cookies from 'js-cookie';
import PropTypes from 'prop-types';
import { useCallback, useEffect, useMemo, useReducer } from 'react';

import AuthApiEndpoints from 'src/services/auth/api';

import i18next from 'i18next';
import { useGetProfileData } from 'src/services/auth/queries';
import { AuthContext } from './auth-context';
import { setSession } from './utils';

// ----------------------------------------------------------------------

const initialState = {
  user: null,
  loading: true,
};

const reducer = (state, action) => {
  console.log('state, action', state, action);
  if (action.type === 'INITIAL') {
    return {
      loading: false,
      user: action.payload.user,
    };
  }
  if (action.type === 'LOGIN') {
    return {
      ...state,
    };
  }
  if (action.type === 'REGISTER') {
    return {
      ...state,
      user: action.payload.user,
    };
  }
  if (action.type === 'LOGOUT') {
    return {
      ...state,
      user: null,
    };
  }
  return state;
};

// ----------------------------------------------------------------------

const STORAGE_KEY = 'accessToken';

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const profileData = useGetProfileData(i18next.language);

  const access_token = Cookies.get('access_token');

  useEffect(() => {
    if (profileData?.data) {
      dispatch({
        type: 'INITIAL',
        payload: {
          user: {
            ...profileData.data,
          },
        },
      });
    }
    if (!access_token) {
      dispatch({
        type: 'INITIAL',
        payload: {
          user: null,
        },
      });
    }
  }, [profileData?.data, access_token]);

  // LOGIN
  const login = useCallback(async (email, password) => {
    const data = {
      email,
      password,
    };

    const response = await AuthApiEndpoints.login(data);

    const token = response?.data?.token;
    const userData = response?.data;

    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    Cookies.set('access_token', token);
    setSession(token);

    dispatch({
      type: 'LOGIN',
      payload: {},
    });
  }, []);

  // LOGOUT
  const logout = useCallback(async () => {
    setSession(null);
    Cookies.remove('access_token');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    dispatch({
      type: 'LOGOUT',
    });
  }, []);

  // ----------------------------------------------------------------------

  const checkAuthenticated = state.user ? 'authenticated' : 'unauthenticated';

  const status = state.loading ? 'loading' : checkAuthenticated;

  const memoizedValue = useMemo(
    () => ({
      user: state.user,
      method: 'jwt',
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
      login,
      logout,
    }),
    [login, logout, state.user, status]
  );

  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = {
  children: PropTypes.node,
};
