import i18next from 'i18next';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllExpenses } from 'src/services/expense/queries';

const DEFAULT_PAGINATION = {
  page: 1,
  limit: 9,
};

// ----------------------------------------------------------------------

export default function useExpensesGridView({ searchValue, filters, sort, debouncedSearchValue }) {
  const { t } = useTranslate();
  const [pagination, setPagination] = useState(DEFAULT_PAGINATION);
  const [resultsToShow, setResultsToShow] = useState([]);

  useEffect(() => {
    setPagination({ ...DEFAULT_PAGINATION });
    setResultsToShow([]);
  }, [filters]);

  useEffect(() => {
    if (searchValue !== null && searchValue !== undefined) {
      setPagination({ ...DEFAULT_PAGINATION });
    }
  }, [searchValue]);

  useEffect(() => {
    setPagination({ ...DEFAULT_PAGINATION });
    setResultsToShow([]);
  }, [sort?.by, sort?.dir]);

  const queryEnabled = pagination.page === 1 || !debouncedSearchValue;
  const queryPage = debouncedSearchValue ? 1 : pagination.page;

  const cleanedFilters = useMemo(() => {
    if (!filters) return {};
    const filtered = {};
    Object.keys(filters).forEach((key) => {
      const value = filters[key];
      if (value !== '' && value !== null && value !== undefined) {
        filtered[key] = value;
      }
    });
    return filtered;
  }, [filters]);

  const {
    isLoading,
    isFetching,
    data: expensesData,
  } = useGetAllExpenses(i18next.language, queryEnabled, {
    page: queryPage,
    limit: pagination.limit,
    search: debouncedSearchValue || '',
    ...(sort?.by && { sort_by: sort.by }),
    ...(sort?.by && sort?.dir && { sort_dir: sort.dir }),
    ...cleanedFilters,
  });

  useEffect(() => {
    if (!expensesData) return;

    const list = expensesData.data?.data || expensesData.data || [];
    if (!Array.isArray(list)) return;

    if (debouncedSearchValue || pagination.page === 1) {
      setResultsToShow(list);
    } else {
      setResultsToShow((prev) => {
        const ids = new Set(prev.map((b) => b._id || b.id));
        const newItems = list.filter((b) => !ids.has(b._id || b.id));
        return [...prev, ...newItems];
      });
    }
  }, [expensesData, debouncedSearchValue, pagination.page]);

  const totalPages =
    expensesData?.data?.meta?.totalPages ||
    expensesData?.meta?.totalPages ||
    1;

  const handleLoadMore = () => {
    if (!isLoading && totalPages > pagination.page) {
      setPagination((prev) => ({ ...prev, page: prev.page + 1 }));
    }
  };

  return {
    t,
    pagination,
    setPagination,
    resultsToShow,
    isLoading,
    isFetching,
    expensesData,
    handleLoadMore,
  };
}
