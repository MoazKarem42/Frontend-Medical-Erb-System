import i18next from 'i18next';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllPayments } from 'src/services/payment/queries';

import { useTable } from 'src/components/table';

export default function usePaymentsListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, sort, filters } = props;
  const [internalFilters, setInternalFilters] = useState(filters);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'paymentRef', label: t('payments.table.payment_id') || 'Payment #', width: 140 },
      { id: 'patient', label: t('payments.table.patient') || 'Patient', width: 180 },
      { id: 'invoice', label: t('payments.table.invoice') || 'Invoice', width: 150 },
      { id: 'amount', label: t('payments.table.amount') || 'Amount', width: 140 },
      { id: 'paymentMethod', label: t('payments.table.method') || 'Method', width: 150 },
      { id: 'paymentDate', label: t('payments.table.date') || 'Payment Date', width: 140 },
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
    defaultOrderBy: 'paymentDate',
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

  const paymentsData = useGetAllPayments(i18next.language, queryEnabled, {
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || '',
    ...cleanedFilters,
  });

  useEffect(() => {
    if (paymentsData?.data?.meta) {
      setPaginationData({
        count: paymentsData.data.meta.total,
        total_pages: paymentsData.data.meta.totalPages,
      });
    }
    if (paymentsData?.data?.data && Array.isArray(paymentsData.data.data)) {
      setTableData(paymentsData.data.data);
    } else if (Array.isArray(paymentsData?.data)) {
      setTableData(paymentsData.data);
    } else {
      setTableData([]);
    }
  }, [paymentsData?.data, setPaginationData, setTableData]);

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
    paymentsData,
  };
}
