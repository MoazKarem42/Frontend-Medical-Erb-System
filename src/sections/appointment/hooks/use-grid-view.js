import i18next from 'i18next';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllAppointments } from 'src/services/appointment/queries';

const DEFAULT_PAGINATION = {
  page: 1,
  limit: 9,
};

export default function useAppointmentsGridView({ searchValue, filters, sort, debouncedSearchValue }) {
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
    data: appointmentsData,
  } = useGetAllAppointments(i18next.language, queryEnabled, {
    page: queryPage,
    limit: pagination.limit,
    search: debouncedSearchValue || '',
    ...(sort?.by && { sort_by: sort.by }),
    ...(sort?.by && sort?.dir && { sort_dir: sort.dir }),
    ...cleanedFilters,
  });

  useEffect(() => {
    if (!appointmentsData?.data) return;

    const list = appointmentsData.data;

    if (debouncedSearchValue || pagination.page === 1) {
      setResultsToShow(list);
    } else {
      setResultsToShow((prev) => {
        const ids = new Set(prev.map((b) => b._id));
        const newAppointments = list.filter((b) => !ids.has(b._id));
        return [...prev, ...newAppointments];
      });
    }
  }, [appointmentsData, debouncedSearchValue, pagination.page]);

  const handleLoadMore = () => {
    if (!isLoading && appointmentsData?.meta?.totalPages > pagination.page) {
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
    appointmentsData,
    handleLoadMore,
  };
}
