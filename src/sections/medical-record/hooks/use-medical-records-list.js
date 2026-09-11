import i18next from 'i18next';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllMedicalRecords } from 'src/services/medical-record/queries';

import { useTable } from 'src/components/table';

export default function useMedicalRecordsListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, sort, filters } = props;
  const [internalFilters, setInternalFilters] = useState(filters);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'patient', label: t('medical_records.table.patient'), width: 180 },
      { id: 'title', label: t('medical_records.table.record'), width: 200 },
      { id: 'doctor', label: t('medical_records.table.doctor'), width: 180 },
      { id: 'clinic', label: t('medical_records.table.clinic'), width: 150 },
      { id: 'visitDate', label: t('medical_records.table.visit_date'), width: 140 },
      // { id: 'attachments', label: t('medical_records.table.attachments'), width: 120 },
      { id: 'status', label: t('medical_records.table.status'), width: 110 },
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
    defaultOrderBy: 'visitDate',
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

  const recordsData = useGetAllMedicalRecords(i18next.language, queryEnabled, {
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || '',
    ...cleanedFilters,
  });

  useEffect(() => {
    if (recordsData?.data?.meta) {
      setPaginationData({
        count: recordsData.data.meta.total,
        total_pages: recordsData.data.meta.totalPages,
      });
    }
    if (recordsData?.data?.data && Array.isArray(recordsData.data.data)) {
      setTableData(recordsData.data.data);
    } else if (Array.isArray(recordsData?.data)) {
      setTableData(recordsData.data);
    } else {
      setTableData([]);
    }
  }, [recordsData?.data, setPaginationData, setTableData]);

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
    recordsData,
  };
}
