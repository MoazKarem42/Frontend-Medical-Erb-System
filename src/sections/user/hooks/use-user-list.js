import { useEffect, useMemo, useState } from 'react';
import i18next from 'i18next';

// services
import { useGetAllUsers } from 'src/services/user/queries';

// components
import { useTranslate } from 'src/locales';
import { useTable } from 'src/components/table';

// ----------------------------------------------------------------------

export default function useUsersListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, sort } = props;
  const [filters, setFilters] = useState();

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'username', label: t('users.table.user'), width: 220 },
      { id: 'gender', label: t('users.table.gender'), width: 120 },
      { id: 'email', label: t('users.table.email'), width: 200 },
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
    defaultOrderBy: 'username',
  });

  const denseHeight = dense ? 60 : 80;
  const [currentTab, setCurrentTab] = useState('users');

  useEffect(() => {
    if (searchValue !== null && searchValue !== undefined) {
      setPage(1);
    }
  }, [searchValue]);

  useEffect(() => {
    setPage(1);
  }, [sort.by, sort.dir]);

  const queryEnabled = page === 1 || !debouncedSearchValue;
  const queryPage = debouncedSearchValue ? 1 : page;

  const usersData = useGetAllUsers(i18next.language, queryEnabled, {
    key: 'all-users',
    page: queryPage,
    page_size: rowsPerPage,
    search: debouncedSearchValue || '',
    ...(sort.by && { sort_by: sort.by }),
    ...(sort.by && sort.dir && { sort_dir: sort.dir }),
    ...filters,
  });

  useEffect(() => {
    if (usersData?.data) {
      setPaginationData({
        count: usersData?.data?.count,
        previous: usersData?.data?.previous,
        total_pages: usersData?.data?.total_pages,
        next: usersData?.data?.next,
      });
    }
    if (usersData?.data?.results?.length > 0) {
      setTableData(usersData?.data?.results);
    } else {
      setTableData([]);
    }
  }, [usersData?.data?.results]);

  return {
    t,
    filters,
    setFilters,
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
    currentTab,
    setCurrentTab,
    usersData,
  };
}
