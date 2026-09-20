import Cookies from 'js-cookie';
import PropTypes from 'prop-types';
import { useCallback, useEffect, useMemo, useReducer } from 'react';

import AuthApiEndpoints from 'src/services/auth/api';

import i18next from 'i18next';
import { useGetProfileData } from 'src/services/auth/queries';
import { AuthContext } from './auth-context';
import { setSession } from './utils';

// ----------------------------------------------------------------------

const storedClinicId = typeof window !== 'undefined' ? localStorage.getItem('clinicId') : null;
const storedUser =
  typeof window !== 'undefined' && localStorage.getItem('user')
    ? (() => {
        try {
          return JSON.parse(localStorage.getItem('user'));
        } catch {
          return null;
        }
      })()
    : null;

const initialState = {
  user: storedUser,
  clinicId: storedUser?.clinicId || storedClinicId || null,
  loading: true,
};

const reducer = (state, action) => {
  // console.log('state, action', state, action);
  if (action.type === 'INITIAL') {
    return {
      loading: false,
      user: action.payload.user,
      clinicId: action.payload.clinicId || action.payload.user?.clinicId || null,
    };
  }
  if (action.type === 'LOGIN') {
    return {
      ...state,
      user: action.payload.user || state.user,
      clinicId: action.payload.clinicId || action.payload.user?.clinicId || state.clinicId,
    };
  }
  if (action.type === 'REGISTER') {
    return {
      ...state,
      user: action.payload.user,
      clinicId: action.payload.clinicId || action.payload.user?.clinicId || state.clinicId,
    };
  }
  if (action.type === 'LOGOUT') {
    return {
      ...state,
      user: null,
      clinicId: null,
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
      const profileUser = profileData.data?.user || profileData.data;
      const clinicId =
        profileUser?.clinicId ||
        profileData.data?.clinicId ||
        state.clinicId ||
        (typeof window !== 'undefined' ? localStorage.getItem('clinicId') : null);

      const userWithClinic = {
        ...profileUser,
        ...(clinicId ? { clinicId } : {}),
      };

      if (clinicId && typeof window !== 'undefined') {
        localStorage.setItem('clinicId', clinicId);
      }

      dispatch({
        type: 'INITIAL',
        payload: {
          user: userWithClinic,
          clinicId: clinicId || null,
        },
      });
    }
    if (!access_token) {
      dispatch({
        type: 'INITIAL',
        payload: {
          user: null,
          clinicId: null,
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

    const token = response?.data?.token || response?.token;
    const userData = response?.data?.user || response?.data;
    const clinicId = userData?.clinicId || response?.data?.clinicId || response?.clinicId;

    const fullUserData = userData
      ? { ...userData, ...(clinicId ? { clinicId } : {}) }
      : null;

    if (token) {
      localStorage.setItem('token', token);
      Cookies.set('access_token', token);
      setSession(token);
    }

    if (fullUserData) {
      localStorage.setItem('user', JSON.stringify(fullUserData));
    }

    if (clinicId) {
      localStorage.setItem('clinicId', clinicId);
    }

    dispatch({
      type: 'LOGIN',
      payload: {
        user: fullUserData,
        clinicId: clinicId || null,
      },
    });
  }, []);

  // LOGOUT
  const logout = useCallback(async () => {
    setSession(null);
    Cookies.remove('access_token');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('clinicId');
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
      clinicId: state.clinicId || state.user?.clinicId || null,
      method: 'jwt',
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
      login,
      logout,
    }),
    [login, logout, state.user, state.clinicId, status]
  );

  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = {
  children: PropTypes.node,
};
