import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import NotificationApiEndpoints from './api';

// ----------------------------------------------------------------------

export const NOTIFICATION_QUERY_KEYS = {
  all: ['notifications'],
  list: (params) => ['notifications', 'list', params],
  unreadCount: ['notifications', 'unread-count'],
};

export function useGetNotifications(language, enabled = true, params = {}) {
  return useQuery({
    queryKey: NOTIFICATION_QUERY_KEYS.list(params),
    queryFn: () => NotificationApiEndpoints.getNotifications(params),
    enabled,
    staleTime: 1000 * 60, // 1 minute
  });
}

export function useGetNotificationUnreadCount(language, enabled = true) {
  return useQuery({
    queryKey: NOTIFICATION_QUERY_KEYS.unreadCount,
    queryFn: () => NotificationApiEndpoints.getUnreadCount(),
    enabled,
    refetchInterval: 1000 * 60 * 2, // Background poll every 2 minutes as fallback
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => NotificationApiEndpoints.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: NOTIFICATION_QUERY_KEYS.all });
    },
  });
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => NotificationApiEndpoints.markAllAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: NOTIFICATION_QUERY_KEYS.all });
    },
  });
}
