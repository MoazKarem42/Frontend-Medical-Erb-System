import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';

import AuthApiEndpoints from './api';

export function useGetProfileData(language) {
  const token = Cookies.get('access_token');

  return useQuery({
    queryKey: ['profile-data', language],
    queryFn: () => AuthApiEndpoints.getProfileData('profile-data'),
    enabled: !!token,
  });
}