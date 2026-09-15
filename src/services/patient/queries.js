import { useQuery } from '@tanstack/react-query';

import PatientApiEndpoints from './api';

export function useGetAllPatients(language, enabled, params) {
  return useQuery({
    queryKey: ['all-patients', language, params],
    queryFn: () => PatientApiEndpoints.getAllPatients(params).then((res) => res),
    enabled,
  });
}

export function useGetPatientById(language, id, enabled) {
  return useQuery({
    queryKey: ['patient-details', language, id],
    queryFn: () => PatientApiEndpoints.getPatientById(id).then((res) => res),
    enabled: Boolean(enabled && id),
  });
}

export function useGetPatientStatement(language, id, enabled) {
  return useQuery({
    queryKey: ['patient-statement', language, id,],
    queryFn: () => PatientApiEndpoints.getPatientStatement(id).then((res) => res),
    enabled: Boolean(enabled && id),
  });
}
