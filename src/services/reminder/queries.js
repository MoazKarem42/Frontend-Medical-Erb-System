import { useQuery } from '@tanstack/react-query';

import ReminderApiEndpoints from './api';

export function useGetAllReminders(language, enabled, params) {
  return useQuery({
    queryKey: ['all-reminders', language, params],
    queryFn: () => ReminderApiEndpoints.getAllReminders(params).then((res) => res),
    enabled,
  });
}

export function useGetDueReminders(language, enabled, params) {
  return useQuery({
    queryKey: ['due-reminders', language, params],
    queryFn: () => ReminderApiEndpoints.getDueReminders(params).then((res) => res),
    enabled,
  });
}

export function useGetReminderById(language, id, enabled) {
  return useQuery({
    queryKey: ['reminder-details', language, id],
    queryFn: () => ReminderApiEndpoints.getReminderById(id).then((res) => res),
    enabled: Boolean(enabled && id),
  });
}
