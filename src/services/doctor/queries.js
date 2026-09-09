import { useQuery } from '@tanstack/react-query';

import DoctorApiEndpoints from './api';

export function useGetAllDoctors(language, enabled, params) {
  return useQuery({
    queryKey: ['all-doctors', language, params],
    queryFn: () => DoctorApiEndpoints.getAllDoctors(params).then((res) => res),
    enabled,
  });
}

export function useGetDoctorById(language, id, enabled) {
  return useQuery({
    queryKey: ['doctor-details', language, id],
    queryFn: () => DoctorApiEndpoints.getDoctorById(id).then((res) => res),
    enabled: Boolean(enabled && id),
  });
}
