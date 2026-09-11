import { useQuery } from '@tanstack/react-query';

import MedicalRecordApiEndpoints from './api';

export function useGetAllMedicalRecords(language, enabled, params) {
  return useQuery({
    queryKey: ['all-medical-records', language, params],
    queryFn: () => MedicalRecordApiEndpoints.getAllMedicalRecords(params).then((res) => res),
    enabled,
  });
}

export function useGetMedicalRecordById(language, id, enabled) {
  return useQuery({
    queryKey: ['medical-record-details', language, id],
    queryFn: () => MedicalRecordApiEndpoints.getMedicalRecordById(id).then((res) => res),
    enabled: Boolean(enabled && id),
  });
}
