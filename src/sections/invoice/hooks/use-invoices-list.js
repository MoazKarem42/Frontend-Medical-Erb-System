import i18next from 'i18next';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllInvoices } from 'src/services/invoice/queries';

import { useTable } from 'src/components/table';

export default function useInvoicesListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, sort, filters } = props;
  const [internalFilters, setInternalFilters] = useState(filters);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'invoiceNumber', label: t('invoices.table.invoice_number') || 'Invoice #', width: 140 },
      { id: 'patient', label: t('invoices.table.patient') || 'Patient', width: 180 },
      { id: 'service', label: t('invoices.table.service') || 'Service', width: 170 },
      { id: 'branch', label: t('invoices.table.branch') || 'Branch', width: 150 },
      { id: 'total', label: t('invoices.table.total') || 'Total', width: 130 },
      { id: 'paid', label: t('invoices.table.paid') || 'Paid', width: 120 },
      { id: 'remaining', label: t('invoices.table.remaining') || 'Remaining', width: 120 },
      { id: 'status', label: t('invoices.table.status') || 'Status', width: 120 },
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
    defaultOrderBy: 'issueDate',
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

  const invoicesData = useGetAllInvoices(i18next.language, queryEnabled, {
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || '',
    ...cleanedFilters,
  });

  useEffect(() => {
    if (invoicesData?.data?.meta) {
      setPaginationData({
        count: invoicesData.data.meta.total,
        total_pages: invoicesData.data.meta.totalPages,
      });
    }
    if (invoicesData?.data?.data && Array.isArray(invoicesData.data.data)) {
      setTableData(invoicesData.data.data);
    } else if (Array.isArray(invoicesData?.data)) {
      setTableData(invoicesData.data);
    } else {
      setTableData([]);
    }
  }, [invoicesData?.data, setPaginationData, setTableData]);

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
    invoicesData,
  };
}
