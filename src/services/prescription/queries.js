import { useQuery } from '@tanstack/react-query';

import PrescriptionApiEndpoints from './api';

export function useGetAllPrescriptions(language, enabled, params) {
  return useQuery({
    queryKey: ['all-prescriptions', language, params],
    queryFn: () => PrescriptionApiEndpoints.getAllPrescriptions(params).then((res) => res),
    enabled,
  });
}

export function useGetPrescriptionById(language, id, enabled) {
  return useQuery({
    queryKey: ['prescription-details', language, id],
    queryFn: () => PrescriptionApiEndpoints.getPrescriptionById(id).then((res) => res),
    enabled: Boolean(enabled && id),
  });
}
