import Cookies from 'js-cookie';
import HttpHelpers from '../helpers';

const AuthApiEndpoints = {
  login: (data) =>
    HttpHelpers.unAuthenticatedAxios.post('auth/login/', data).then((response) => response.data),

  forgetPassword: (data) =>
    HttpHelpers.unAuthenticatedAxios
      .post('auth/forget-password/', data)
      .then((response) => response.data),

  verifyOtp: (data) =>
    HttpHelpers.unAuthenticatedAxios
      .post('auth/verify-otp/', data)
      .then((response) => response.data),

  resetPassword: (data) =>
    HttpHelpers.unAuthenticatedAxios
      .post('auth/reset-password/', data)
      .then((response) => response.data),

  getProfileData: (key) =>
    HttpHelpers.authenticatedAxios
      .get('auth/me', { params: { key } })
      .then((response) => response?.data)
      .catch((err) => {
        // Cookies.set('refresh_token', null)
        err.response.status === 401
          ? console.log('Token expired, please login again')
          : Cookies.set('refresh_token', null);
      }),
};

export default AuthApiEndpoints;
