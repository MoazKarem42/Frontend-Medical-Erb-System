import axios from 'axios';
import Cookies from 'js-cookie';
import { queryClient } from 'src/utils/react-query';

class HttpHelpers {
  constructor() {
    this.userData = {}
  }

  setBaseUrl(apiBaseUrl) {
    this.apiBaseUrl = apiBaseUrl;
    this.authenticatedAxios = axios.create({ baseURL: this.apiBaseUrl });
    this.unAuthenticatedAxios = axios.create({ baseURL: this.apiBaseUrl });
    this.addAuthenticationInterceptor();
    this.addUnAuthenticationInterceptor();
    this.addExtraHeaders();
  }

  getAccessToken() {
    return Cookies.get('access_token');
  }

  getRefreshToken() {
    return Cookies.get('refresh_token');
  }

  getLocale() {
    return Cookies.get('lang');
  }

  addExtraHeaders(headers) {
    this.authenticatedAxios.defaults.headers.common = headers;
  }
  addAuthenticationInterceptor() {
    this.authenticatedAxios.interceptors.request.use(
      async (config) => {
        const locale = await this.getLocale() || 'en';
        config.headers['Accept-Language'] = locale;
  
        const accessToken = await this.getAccessToken();
        if (accessToken) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
  
        return config;
      },
      async (error) => Promise.reject(error)
    );
  
    this.authenticatedAxios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const refreshToken = this.getRefreshToken();
        // Only intercept 401s that need token refresh
        if (error.response?.status === 401 && refreshToken) {
          const originalRequest = error.config;

          // Avoid infinite 401 / refresh loops on the same request
          if (originalRequest?._authRetry) {
            return Promise.reject(error);
          }
          originalRequest._authRetry = true;
  
          try {
            const bodyFormData = new FormData();
            bodyFormData.append('refresh', refreshToken);
  
            // Step 1: Refresh token
            const refreshResponse = await axios.post(
              // check if the api base url ends with a slash
              this.apiBaseUrl + (this.apiBaseUrl.endsWith('/') ? '' : '/') + 'users/refresh/',
              bodyFormData,
              {
                headers: { 'Content-Type': 'application/json' }
              }
            );

            // if refresh token is not valid, redirect to login
            if (refreshResponse.status === 401) {
              window.location.pathname = 'auth/jwt/login';
              return Promise.reject(error);
            }
  
            const { access: newAccessToken, refresh: newRefreshToken } = refreshResponse.data;
  
            // Step 2: Save new tokens
            Cookies.set('access_token', newAccessToken);
            Cookies.set('refresh_token', newRefreshToken);
  
            // Step 3: Update Axios headers
            axios.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
  
            // Step 4: Re-run the failed request on the same instance (baseURL, interceptors, etc.)
            const retryResponse = await this.authenticatedAxios.request(originalRequest);
  
            // Ensure the retry returns proper data for React Query
            const queryKey = originalRequest.params?.key ||
                             originalRequest.key ||
                             JSON.parse(originalRequest.data ?? {})?.key ||
                             originalRequest.get('key');
  
            const locale = await this.getLocale() || 'en';
  
            // Step 5: Update cache manually so UI updates
            if (queryKey) {
              queryClient.setQueryData([queryKey, locale], retryResponse.data);
            }
  
            // Step 6: Fulfill the original caller with the successful retry
            return retryResponse;
  
          } catch (tokenError) {
            console.log('tokenError', tokenError)
            if (tokenError.response?.status === 401) {
              window.location.pathname = 'auth/jwt/login';
              Cookies.remove('access_token');
              Cookies.remove('refresh_token');
              return Promise.reject(error);
            }
            // window.location.pathname = 'auth/jwt/login';
            return Promise.reject(tokenError);
          }
        }

        if (error.response?.status === 401 && !refreshToken)  {
          window.location.pathname = 'auth/jwt/login';
          return Promise.reject(error);
        }
        return Promise.reject(error);
      }
    );
  }

  addUnAuthenticationInterceptor() {
    this.unAuthenticatedAxios.interceptors.request.use(
      async (config) => {
        const locale = this.getLocale() || 'en';

        config.headers['Accept-Language'] = locale;
        // config.headers['Strict-Transport-Security'] = 'Max-Age=31536000; includeSubDomains; preload';

        // config.headers['Access-Control-Allow-Origin'] = '*';

        return config;
      },
      (error) => Promise.reject(error)
    );
  }
}
{/* eslint-disable */ }
export default new HttpHelpers();
