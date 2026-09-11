import i18next from 'i18next';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllServices } from 'src/services/service/queries';

import { useTable } from 'src/components/table';

export default function useServicesListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, sort, filters } = props;
  const [internalFilters, setInternalFilters] = useState(filters);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'name', label: t('services.table.name') || 'Service', width: 220 },
      { id: 'category', label: t('services.table.category') || 'Category', width: 150 },
      { id: 'branch', label: t('services.table.branch') || 'Branch', width: 180 },
      { id: 'price', label: t('services.table.price') || 'Price', width: 140 },
      { id: 'duration', label: t('services.table.duration') || 'Duration', width: 130 },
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

  useEffect(() => {
    setInternalFilters(filters);
    setPage(1);
  }, [filters, setPage]);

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

  const servicesData = useGetAllServices(i18next.language, queryEnabled, {
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || '',
    ...cleanedFilters,
  });

  useEffect(() => {
    if (servicesData?.data?.meta) {
      setPaginationData({
        count: servicesData.data.meta.total,
        total_pages: servicesData.data.meta.totalPages,
      });
    }
    if (servicesData?.data?.data && Array.isArray(servicesData.data.data)) {
      setTableData(servicesData.data.data);
    } else if (Array.isArray(servicesData?.data)) {
      setTableData(servicesData.data);
    } else {
      setTableData([]);
    }
  }, [servicesData?.data, setPaginationData, setTableData]);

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
    servicesData,
  };
}
