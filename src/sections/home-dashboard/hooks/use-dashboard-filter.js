import i18next from 'i18next';
import { useMemo, useState, useCallback } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllBranches } from 'src/services/branch/queries';

// ----------------------------------------------------------------------

export function useDashboardFilter() {
  const { t } = useTranslate();

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  const [month, setMonth] = useState(currentMonth);
  const [year, setYear] = useState(currentYear);
  const [branch, setBranch] = useState('');

  // Fetch branches for filter dropdown
  const { data: branchesResponse, isLoading: isBranchesLoading } = useGetAllBranches(
    i18next.language,
    true,
    { limit: 100 }
  );

  const branchOptions = useMemo(() => {
    const list = branchesResponse?.data?.data || branchesResponse?.data || [];
    if (!Array.isArray(list)) return [{ value: '', label: t('home_dashboard.filters.all_branches') || 'All Branches' }];

    return [
      { value: '', label: t('home_dashboard.filters.all_branches') || 'All Branches' },
      ...list.map((b) => ({
        value: b._id || b.id,
        label: b.name || 'Branch',
      })),
    ];
  }, [branchesResponse, t]);

  const monthOptions = useMemo(
    () => [
      { value: 1, label: t('home_dashboard.months.1') || 'January' },
      { value: 2, label: t('home_dashboard.months.2') || 'February' },
      { value: 3, label: t('home_dashboard.months.3') || 'March' },
      { value: 4, label: t('home_dashboard.months.4') || 'April' },
      { value: 5, label: t('home_dashboard.months.5') || 'May' },
      { value: 6, label: t('home_dashboard.months.6') || 'June' },
      { value: 7, label: t('home_dashboard.months.7') || 'July' },
      { value: 8, label: t('home_dashboard.months.8') || 'August' },
      { value: 9, label: t('home_dashboard.months.9') || 'September' },
      { value: 10, label: t('home_dashboard.months.10') || 'October' },
      { value: 11, label: t('home_dashboard.months.11') || 'November' },
      { value: 12, label: t('home_dashboard.months.12') || 'December' },
    ],
    [t]
  );

  const yearOptions = useMemo(() => {
    const years = [];
    for (let y = currentYear; y >= currentYear - 5; y -= 1) {
      years.push({ value: y, label: String(y) });
    }
    return years;
  }, [currentYear]);

  const handleMonthChange = useCallback((e) => {
    const val = Number(e.target.value);
    setMonth(val);
  }, []);

  const handleYearChange = useCallback((e) => {
    const val = Number(e.target.value);
    setYear(val);
  }, []);

  const handleBranchChange = useCallback((e) => {
    setBranch(e.target.value);
  }, []);

  const handleResetFilters = useCallback(() => {
    setMonth(currentMonth);
    setYear(currentYear);
    setBranch('');
  }, [currentMonth, currentYear]);

  const filters = useMemo(() => {
    const params = { month, year };
    if (branch) {
      params.branch = branch;
    }
    return params;
  }, [month, year, branch]);

  return {
    month,
    year,
    branch,
    filters,
    monthOptions,
    yearOptions,
    branchOptions,
    isBranchesLoading,
    handleMonthChange,
    handleYearChange,
    handleBranchChange,
    handleResetFilters,
  };
}
