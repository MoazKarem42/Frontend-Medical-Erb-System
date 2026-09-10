import { useQuery } from '@tanstack/react-query';

import AppointmentApiEndpoints from './api';

export function useGetAllAppointments(language, enabled, params) {
  return useQuery({
    queryKey: ['all-appointments', language, params],
    queryFn: () => AppointmentApiEndpoints.getAllAppointments(params).then((res) => res),
    enabled,
  });
}

export function useGetAppointmentById(language, id, enabled) {
  return useQuery({
    queryKey: ['appointment-details', language, id],
    queryFn: () => AppointmentApiEndpoints.getAppointmentById(id).then((res) => res),
    enabled: Boolean(enabled && id),
  });
}
