import i18next from 'i18next';
import { useMemo, useCallback } from 'react';

import { useDashboardFilter } from './use-dashboard-filter';
import {
  useGetDashboardOverview,
  useGetDashboardAnalytics,
} from 'src/services/home-dashboard/queries';

// ----------------------------------------------------------------------

export function useHomeDashboard() {
  const filterState = useDashboardFilter();
  const { filters } = filterState;

  const {
    data: overviewResponse,
    isLoading: isOverviewLoading,
    isError: isOverviewError,
    refetch: refetchOverview,
  } = useGetDashboardOverview(i18next.language, true, filters);

  const {
    data: analyticsResponse,
    isLoading: isAnalyticsLoading,
    isError: isAnalyticsError,
    refetch: refetchAnalytics,
  } = useGetDashboardAnalytics(i18next.language, true, filters);

  const overview = useMemo(
    () => overviewResponse?.data || {},
    [overviewResponse]
  );

  const analytics = useMemo(
    () => analyticsResponse?.data || {},
    [analyticsResponse]
  );

  const handleRefresh = useCallback(() => {
    refetchOverview();
    refetchAnalytics();
  }, [refetchOverview, refetchAnalytics]);

  return {
    ...filterState,
    overview,
    analytics,
    isLoading: isOverviewLoading || isAnalyticsLoading,
    isOverviewLoading,
    isAnalyticsLoading,
    isError: isOverviewError || isAnalyticsError,
    handleRefresh,
  };
}
