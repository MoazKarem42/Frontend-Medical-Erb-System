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

export function useGetAppointmentSummary(language, enabled, filters = {}) {
  const baseFilters = {};
  if (filters.branch) baseFilters.branch = filters.branch;
  if (filters.doctor) baseFilters.doctor = filters.doctor;
  if (filters.date) baseFilters.date = filters.date;

  return useQuery({
    queryKey: ['appointment-summary', language, baseFilters],
    queryFn: async () => {
      const [totalRes, completedRes, scheduledRes, cancelledRes, noShowRes] = await Promise.all([
        AppointmentApiEndpoints.getAllAppointments({ ...baseFilters, limit: 1 }),
        AppointmentApiEndpoints.getAllAppointments({ ...baseFilters, status: 'completed', limit: 1 }),
        AppointmentApiEndpoints.getAllAppointments({ ...baseFilters, status: 'scheduled', limit: 1 }),
        AppointmentApiEndpoints.getAllAppointments({ ...baseFilters, status: 'cancelled', limit: 1 }),
        AppointmentApiEndpoints.getAllAppointments({ ...baseFilters, status: 'no_show', limit: 1 }),
      ]);

      const getTotal = (res) => res?.meta?.total ?? res?.data?.meta?.total ?? 0;

      return {
        total: getTotal(totalRes),
        completed: getTotal(completedRes),
        scheduled: getTotal(scheduledRes),
        cancelled: getTotal(cancelledRes),
        noShow: getTotal(noShowRes),
      };
    },
    enabled,
  });
}

export function useGetConfirmedAppointments(language, enabled, params = {}) {
  return useQuery({
    queryKey: ['confirmed-appointments', language, params],
    queryFn: () =>
      AppointmentApiEndpoints.getAllAppointments({
        status: 'confirmed',
        limit: 100,
        ...params,
      }).then((res) => res),
    enabled,
  });
}
