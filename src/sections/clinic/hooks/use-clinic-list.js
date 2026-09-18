import { useEffect, useMemo, useState } from 'react';
import i18next from 'i18next';

// services
import { useGetAllClinics } from 'src/services/clinic/queries';

// components
import { useTranslate } from 'src/locales';
import { useTable } from 'src/components/table';

export default function useClinicsListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, sort, filters } = props;
  const [internalFilters, setInternalFilters] = useState(filters);

  useEffect(() => {
    setInternalFilters(filters);
    setPage(1);
  }, [filters]);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'name', label: t('clinics.table.clinic'), width: 220 },
      { id: 'email', label: t('clinics.table.email'), width: 200 },
      { id: 'phone', label: t('clinics.table.phone'), width: 200 },
      { id: 'taxNumber', label: t('clinics.table.taxNumber'), width: 160 },
      { id: 'status', label: t('clinics.table.status'), width: 120 },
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

  const clinicsData = useGetAllClinics(i18next.language, queryEnabled, {
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || '',
    ...cleanedFilters,
  });

  useEffect(() => {
    if (clinicsData?.data?.meta) {
      setPaginationData({
        count: clinicsData.data.meta.total,
        total_pages: clinicsData.data.meta.totalPages,
      });
    }
    if (clinicsData?.data?.data && Array.isArray(clinicsData.data.data)) {
      setTableData(clinicsData.data.data);
    } else {
      setTableData([]);
    }
  }, [clinicsData?.data, setPaginationData, setTableData]);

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
    clinicsData,
  };
}
