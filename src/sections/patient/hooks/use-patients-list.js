import i18next from 'i18next';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllPatients } from 'src/services/patient/queries';

import { useTable } from 'src/components/table';

export default function usePatientsListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, sort, filters } = props;
  const [internalFilters, setInternalFilters] = useState(filters);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'name', label: t('patients.table.patient'), width: 200 },
      { id: 'branch', label: t('patients.table.branch'), width: 160 },
      { id: 'phone', label: t('patients.table.phone'), width: 140 },
      { id: 'email', label: t('patients.table.email'), width: 160 },
      { id: 'gender', label: t('patients.table.gender'), width: 110 },
      // { id: 'dateOfBirth', label: t('patients.table.age'), width: 110 },
      // { id: 'maritalStatus', label: t('patients.table.marital_status'), width: 130 },
      { id: 'nationalId', label: t('patients.table.national_id'), width: 150 },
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

  const patientsData = useGetAllPatients(i18next.language, queryEnabled, {
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || '',
    ...cleanedFilters,
  });

  useEffect(() => {
    if (patientsData?.data?.meta) {
      setPaginationData({
        count: patientsData.data.meta.total,
        total_pages: patientsData.data.meta.totalPages,
      });
    }
    if (patientsData?.data?.data && Array.isArray(patientsData.data.data)) {
      setTableData(patientsData.data.data);
    } else {
      setTableData([]);
    }
  }, [patientsData?.data, setPaginationData, setTableData]);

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
    patientsData,
  };
}
