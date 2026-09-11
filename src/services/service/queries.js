import { useQuery } from '@tanstack/react-query';

import ServiceApiEndpoints from './api';

export function useGetAllServices(language, enabled, params) {
  return useQuery({
    queryKey: ['all-services', language, params],
    queryFn: () => ServiceApiEndpoints.getAllServices(params).then((res) => res),
    enabled,
  });
}

export function useGetServiceById(language, id, enabled) {
  return useQuery({
    queryKey: ['service-details', language, id],
    queryFn: () => ServiceApiEndpoints.getServiceById(id).then((res) => res),
    enabled: Boolean(enabled && id),
  });
}
