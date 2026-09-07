import Cookies from 'js-cookie';
import HttpHelpers from '../helpers';

const AuthApiEndpoints = {
  login: (data) =>
    HttpHelpers.unAuthenticatedAxios.post('auth/login/', data).then((response) => response.data),
};

export default AuthApiEndpoints;
