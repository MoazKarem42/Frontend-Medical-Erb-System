import i18next from 'i18next';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllDoctors } from 'src/services/doctor/queries';

import { useTable } from 'src/components/table';

export default function useDoctorsListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, sort, filters } = props;
  const [internalFilters, setInternalFilters] = useState(filters);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'name', label: t('doctors.table.doctor'), width: 180 },
      { id: 'specialty', label: t('doctors.table.specialty'), width: 140 },
      { id: 'branch', label: t('doctors.table.branch'), width: 160 },
      // { id: 'phone', label: t('doctors.table.phone'), width: 140 },
      // { id: 'email', label: t('doctors.table.email'), width: 160 },
      { id: 'fees', label: t('doctors.table.fees'), width: 150 },
      { id: 'workingHours', label: t('doctors.table.working_hours'), width: 140 },
      // { id: 'workingDays', label: t('doctors.table.working_days'), width: 150 },
      { id: 'isActive', label: t('doctors.table.status'), width: 110 },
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

  const doctorsData = useGetAllDoctors(i18next.language, queryEnabled, {
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || '',
    ...cleanedFilters,
  });

  useEffect(() => {
    if (doctorsData?.data?.meta) {
      setPaginationData({
        count: doctorsData.data.meta.total,
        total_pages: doctorsData.data.meta.totalPages,
      });
    }
    if (doctorsData?.data?.data && Array.isArray(doctorsData.data.data)) {
      setTableData(doctorsData.data.data);
    } else {
      setTableData([]);
    }
  }, [doctorsData?.data, setPaginationData, setTableData]);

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
    doctorsData,
  };
}
