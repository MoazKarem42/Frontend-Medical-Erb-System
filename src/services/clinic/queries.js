import { useQuery } from '@tanstack/react-query';

import ClinicApiEndpoints from './api';

export function useGetAllClinics(language, enabled, params) {
  return useQuery({
    queryKey: ['all-clinics', language, params],
    queryFn: () => ClinicApiEndpoints.getAllClinics(params).then((res) => res),
    enabled,
  });
}

export function useGetClinicById(language, id, enabled) {
  return useQuery({
    queryKey: ['clinic-details', language, id],
    queryFn: () => ClinicApiEndpoints.getClinicById(id).then((res) => res),
    enabled: Boolean(enabled && id),
  });
}
