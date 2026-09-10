import i18next from 'i18next';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllAppointments } from 'src/services/appointment/queries';

import { useTable } from 'src/components/table';

export default function useAppointmentsListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, sort, filters } = props;
  const [internalFilters, setInternalFilters] = useState(filters);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'date', label: t('appointments.table.appointment'), width: 220 },
      { id: 'patient', label: t('appointments.table.patient'), width: 180 },
      { id: 'doctor', label: t('appointments.table.doctor'), width: 180 },
      { id: 'branch', label: t('appointments.table.branch'), width: 150 },
      { id: 'type', label: t('appointments.table.type'), width: 130 },
      { id: 'fee', label: t('appointments.table.fee'), width: 110 },
      { id: 'status', label: t('appointments.table.status'), width: 130 },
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
    defaultOrderBy: 'date',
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

  const appointmentsData = useGetAllAppointments(i18next.language, queryEnabled, {
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || '',
    ...cleanedFilters,
  });

  useEffect(() => {
    if (appointmentsData?.data?.meta) {
      setPaginationData({
        count: appointmentsData.data.meta.total,
        total_pages: appointmentsData.data.meta.totalPages,
      });
    }
    if (appointmentsData?.data?.data && Array.isArray(appointmentsData.data.data)) {
      setTableData(appointmentsData.data.data);
    } else {
      setTableData([]);
    }
  }, [appointmentsData?.data, setPaginationData, setTableData]);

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
    appointmentsData,
  };
}
