import i18next from 'i18next';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllPrescriptions } from 'src/services/prescription/queries';

import { useTable } from 'src/components/table';

export default function usePrescriptionsListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, sort, filters } = props;
  const [internalFilters, setInternalFilters] = useState(filters);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'prescriptionDate', label: t('prescriptions.table.prescription_date'), width: 180 },
      { id: 'patient', label: t('prescriptions.table.patient'), width: 200 },
      { id: 'doctor', label: t('prescriptions.table.doctor'), width: 200 },
      { id: 'branch', label: t('prescriptions.table.branch'), width: 160 },
      { id: 'medicines', label: t('prescriptions.table.medicines'), width: 180 },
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
    defaultOrderBy: 'prescriptionDate',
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

  const prescriptionsData = useGetAllPrescriptions(i18next.language, queryEnabled, {
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || '',
    ...cleanedFilters,
  });

  useEffect(() => {
    if (prescriptionsData?.data?.meta) {
      setPaginationData({
        count: prescriptionsData.data.meta.total,
        total_pages: prescriptionsData.data.meta.totalPages,
      });
    }
    if (prescriptionsData?.data?.data && Array.isArray(prescriptionsData.data.data)) {
      setTableData(prescriptionsData.data.data);
    } else if (Array.isArray(prescriptionsData?.data)) {
      setTableData(prescriptionsData.data);
    } else {
      setTableData([]);
    }
  }, [prescriptionsData?.data, setPaginationData, setTableData]);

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
    prescriptionsData,
  };
}
