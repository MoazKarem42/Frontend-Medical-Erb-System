import { useEffect, useMemo, useState } from 'react';
import i18next from 'i18next';

// services
import { useGetAllBranches } from 'src/services/branch/queries';

// components
import { useTranslate } from 'src/locales';
import { useTable } from 'src/components/table';

export default function useBranchesListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, sort, filters } = props;
  const [internalFilters, setInternalFilters] = useState(filters);

  useEffect(() => {
    setInternalFilters(filters);
    setPage(1);
  }, [filters]);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'name', label: t('branches.table.branch'), width: 180 },
      { id: 'clinic', label: t('branches.table.clinic'), width: 180 },
      { id: 'phone', label: t('branches.table.phone'), width: 140 },
      { id: 'email', label: t('branches.table.email'), width: 180 },
      { id: 'address', label: t('branches.table.address'), width: 180 },
      { id: 'workingHours', label: t('branches.table.working_hours'), width: 140 },
      { id: 'workingDays', label: t('branches.table.working_days'), width: 160 },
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
  }, [searchValue, setPage]);

  useEffect(() => {
    setPage(1);
  }, [sort?.by, sort?.dir, setPage]);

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

  const branchesData = useGetAllBranches(i18next.language, queryEnabled, {
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || '',
    ...cleanedFilters,
  });

  useEffect(() => {
    if (branchesData?.data?.meta) {
      setPaginationData({
        count: branchesData.data.meta.total,
        total_pages: branchesData.data.meta.totalPages,
      });
    }
    if (branchesData?.data?.data && Array.isArray(branchesData.data.data)) {
      setTableData(branchesData.data.data);
    } else {
      setTableData([]);
    }
  }, [branchesData?.data, setPaginationData, setTableData]);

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
    branchesData,
  };
}
