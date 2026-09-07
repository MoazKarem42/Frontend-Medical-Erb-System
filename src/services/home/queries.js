
import { useQuery } from '@tanstack/react-query';


import HomeApiEndpoints from './api';

export function useGetHomeData(language, enabled) {
  return useQuery({
    queryKey: ['home-data',language],
    queryFn: () =>  HomeApiEndpoints.getHomeData('home-data'),
    enabled
  });
}
