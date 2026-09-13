import { useQuery } from '@tanstack/react-query';

import HomeDashboardApiEndpoints from './api';

export function useGetDashboardOverview(language, enabled, params) {
  return useQuery({
    queryKey: ['dashboard-overview', language, params],
    queryFn: () => HomeDashboardApiEndpoints.getDashboardOverview(params),
    enabled,
  });
}

export function useGetDashboardAnalytics(language, enabled, params) {
  return useQuery({
    queryKey: ['dashboard-analytics', language, params],
    queryFn: () => HomeDashboardApiEndpoints.getDashboardAnalytics(params),
    enabled,
  });
}
