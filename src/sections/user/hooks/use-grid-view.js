import i18next from 'i18next';
import { useEffect, useState } from 'react';
// from services
import { useGetAllUsers } from 'src/services/user/queries';
// from components
import { useTranslate } from '@/locales';

const DEFAULT_PAGINATION = {
  page: 1,
  page_size: 9,
};

export default function useUsersGridView({ searchValue, filters, sort, debouncedSearchValue }) {
  const { t } = useTranslate();
  const [pagination, setPagination] = useState(DEFAULT_PAGINATION);
  const [resultsToShow, setResultsToShow] = useState([]);

  // Reset pagination immediately when search value changes (before debounce)
  useEffect(() => {
    if (searchValue !== null && searchValue !== undefined) {
      setPagination({ ...DEFAULT_PAGINATION });
      // setResultsToShow([]);
    }
  }, [searchValue]);

  // Reset pagination when sort changes
  useEffect(() => {
    setPagination({ ...DEFAULT_PAGINATION });
    setResultsToShow([]);
  }, [sort.by, sort.dir]);

  // Prevent API call if page > 1 and there's a search value
  const queryEnabled = pagination.page === 1 || !debouncedSearchValue;
  const queryPage = debouncedSearchValue ? 1 : pagination.page;

  const {
    isLoading,
    isFetching,
    data: usersData,
  } = useGetAllUsers(i18next.language, queryEnabled, {
    key: 'all-users',
    page: queryPage,
    page_size: pagination.page_size,
    search: debouncedSearchValue || '',
    ...(sort.by && { sort_by: sort.by }),
    ...(sort.by && sort.dir && { sort_dir: sort.dir }),
    ...filters,
  });

  useEffect(() => {
    if (!usersData) return;

    if (debouncedSearchValue) {
      setResultsToShow(usersData?.results);
    } else {
      if (pagination.page === 1) {
        setResultsToShow(usersData?.results);
      } else {
        // Deduplicate
        setResultsToShow((prev) => {
          const ids = new Set(prev.map((u) => u.id));
          const newUsers = usersData?.results.filter((u) => !ids.has(u.id));
          return [...prev, ...newUsers];
        });
      }
    }
  }, [usersData, debouncedSearchValue, pagination.page]);

  const handleLoadMore = () => {
    if (!isLoading && usersData?.next) {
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
    usersData,
    handleLoadMore,
  };
}
