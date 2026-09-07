import Cookies from 'js-cookie';
import PropTypes from 'prop-types';
import { useCallback, useEffect, useMemo, useReducer } from 'react';

import AuthApiEndpoints from 'src/services/auth/api';

import { useGetCurrentUserPermissionsList } from '@/services/user/queries';
import { useGetTenantFeatures } from '@/services/tenants/queries';
import i18next from 'i18next';
import { useGetProfileData } from 'src/services/auth/queries';
import { AuthContext } from './auth-context';
import { setSession } from './utils';

// ----------------------------------------------------------------------

// NOTE:
// We only build demo at basic level.
// Customer will need to do some extra handling yourself if you want to extend the logic and other features...

// ----------------------------------------------------------------------

const initialState = {
  user: null,
  loading: true,
};

const reducer = (state, action) => {
  console.log('state, action', state, action)
  if (action.type === 'INITIAL') {
    return {
      loading: false,
      user: action.payload.user,
    };
  }
  if (action.type === 'LOGIN') {
    return {
      ...state,
      // user: action.payload.user,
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


  const access_token = Cookies.get("access_token");

  // get user permissions
  const { isLoading: isUserPermissionsLoading, data: userPermissionsList } = useGetCurrentUserPermissionsList(i18next.language, Boolean(profileData?.data?.id), { user_id: profileData?.data?.id });

  // get tenant features (called when user is logged in)
  const { data: tenantFeatures } = useGetTenantFeatures(!!access_token);


  useEffect(() => {
    if (profileData?.data) {
      dispatch({
        type: 'INITIAL',
        payload: {
          user: {
            ...profileData.data,
            userPermissionsList: userPermissionsList ?? null,
            tenantFeatures: tenantFeatures ?? null,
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
  }, [profileData?.data, access_token, userPermissionsList?.length, tenantFeatures]);

  // LOGIN
  const login = useCallback(async (identifier, password) => {
    const data = {
      identifier,
      password,
    };
    console.error(password, 'xxxxxxxxxxxxxxxx', identifier);

    // const response = await axios.post(endpoints.auth.login, data);
    const response = await AuthApiEndpoints.login(data);

    localStorage.setItem('token', response?.access);
    localStorage.setItem('user', JSON.stringify(response?.user_data));
    Cookies.set("access_token", response?.access);
    Cookies.set("refresh_token", response?.refresh);
    setSession(response?.access);

    dispatch({
      type: 'LOGIN',
      payload: {
        // user: {
        //   // user: response?.user_data,
        //   // accessToken: response?.access,
        // },
      },
    });
  }, []);

  // LOGOUT
  const logout = useCallback(async () => {
    setSession(null);
    Cookies.remove("access_token");
    Cookies.remove("refresh_token");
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
      //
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
