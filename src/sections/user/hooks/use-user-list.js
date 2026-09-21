import { useEffect, useMemo, useState } from 'react';
import i18next from 'i18next';

// services
import { useGetAllUsers } from 'src/services/user/queries';

// components
import { useTranslate } from 'src/locales';
import { useTable } from 'src/components/table';
import { useAuthContext } from '@/auth/hooks';

export default function useUsersListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, sort, filters } = props;
  const [internalFilters, setInternalFilters] = useState(filters);
  const { clinicId } = useAuthContext();
  useEffect(() => {
    setInternalFilters(filters);
    setPage(1);
  }, [filters]);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'name', label: t('users.table.user'), width: 220 },
      { id: 'email', label: t('users.table.email'), width: 200 },
      { id: 'phone', label: t('users.table.phone'), width: 200 },
      { id: 'role', label: t('users.table.role'), width: 120 },
      { id: 'status', label: t('users.table.status'), width: 120 },
      { id: '', width: 88 },
    ],
    [t]
  );

  const {
    dense,
    order,
    page,
    setPage,
    orderBy,
    rowsPerPage,
    selected,
    onChangePage,
    onChangeRowsPerPage,
    paginationData,
    setPaginationData,
    tableData,
    setTableData,
  } = useTable({
    defaultOrderBy: 'name',
  });

  const denseHeight = dense ? 60 : 80;

  useEffect(() => {
    if (searchValue !== null && searchValue !== undefined) {
      setPage(1);
    }
  }, [searchValue]);

  useEffect(() => {
    setPage(1);
  }, [sort?.by, sort?.dir]);

  const queryEnabled = page === 1 || !debouncedSearchValue;
  const queryPage = debouncedSearchValue ? 1 : page;

  const cleanedFilters = useMemo(() => {
    if (!internalFilters) return {};
    const filtered = {};
    Object.keys(internalFilters).forEach((key) => {
      const value = internalFilters[key];
      if (value !== '' && value !== null && value !== undefined) {
        filtered[key] = value;
      }
    });
    return filtered;
  }, [internalFilters]);

  const usersData = useGetAllUsers(i18next.language, queryEnabled, {
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || '',
    clinicId,
    ...cleanedFilters,
  });

  useEffect(() => {
    if (usersData?.data?.meta) {
      setPaginationData({
        count: usersData.data.meta.total,
        total_pages: usersData.data.meta.totalPages,
      });
    }
    if (usersData?.data?.data && Array.isArray(usersData.data.data)) {
      setTableData(usersData.data.data);
    } else {
      setTableData([]);
    }
  }, [usersData?.data]);

  return {
    t,
    filters: internalFilters,
    setFilters: setInternalFilters,
    TABLE_HEAD,
    dense,
    order,
    page,
    setPage,
    orderBy,
    rowsPerPage,
    selected,
    onChangePage,
    onChangeRowsPerPage,
    paginationData,
    setPaginationData,
    tableData,
    setTableData,
    denseHeight,
    usersData,
  };
}
