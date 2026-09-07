import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSnackbar } from 'notistack';

import AppointmentsApiEndpoints from './api';

export function useGetAllAppointments(language, enabled, params) {
  console.log("useGetAllAppointments called with params:", params);
  return useQuery({
    queryKey: ['all-appointments', language, params],
    queryFn: () => AppointmentsApiEndpoints.getAllAppointments(params).then((res) => res),
    enabled,
  });
}

export function useGetAppointmentsCalendarView(language, enabled, params) {
  return useQuery({
    queryKey: ['appointments-calendar-view', language, params],
    queryFn: () => AppointmentsApiEndpoints.getAppointmentsCalendarView(params).then((res) => res),
    enabled,
  });
}

export function useGetAppointmentDetails(language, enabled, params) {
  return useQuery({
    queryKey: ['appointment-details', language, params],
    queryFn: () => AppointmentsApiEndpoints.getAppointmentDetails(params).then((res) => res),
    enabled,
  });
}

export function useResendUtilityConfirmationMutation() {
  const queryClient = useQueryClient();
  const { enqueueSnackbar } = useSnackbar();

  return useMutation({
    mutationFn: (appointment_id) =>
      AppointmentsApiEndpoints.resendUtilityConfirmation({ appointment_id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-appointments'] });
      queryClient.invalidateQueries({ queryKey: ['appointments-calendar-view'] });
      enqueueSnackbar('Utility confirmation resent successfully', { variant: 'success' });
    },
    onError: (error) => {
      enqueueSnackbar(
        error?.response?.data?.error ||
          error?.response?.data?.detail ||
          'Failed to resend utility confirmation',
        { variant: 'error' }
      );
    },
  });
}
