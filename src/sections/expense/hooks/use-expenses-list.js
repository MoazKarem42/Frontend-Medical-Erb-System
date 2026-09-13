import i18next from 'i18next';
import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllExpenses } from 'src/services/expense/queries';

import { useTable } from 'src/components/table';

// ----------------------------------------------------------------------

export default function useExpensesListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, sort, filters } = props;
  const [internalFilters, setInternalFilters] = useState(filters);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'title', label: t('expenses.table.title') || 'Title', width: 220 },
      { id: 'branch', label: t('expenses.table.branch') || 'Branch', width: 150 },
      { id: 'amount', label: t('expenses.table.amount') || 'Amount', width: 140 },
      { id: 'category', label: t('expenses.table.category') || 'Category', width: 140 },
      { id: 'date', label: t('expenses.table.date') || 'Date', width: 130 },
      { id: 'paymentMethod', label: t('expenses.table.method') || 'Method', width: 140 },
      { id: 'receipt', label: t('expenses.table.receipt') || 'Receipt', width: 100 },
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

  const expensesData = useGetAllExpenses(i18next.language, queryEnabled, {
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || '',
    ...cleanedFilters,
  });

  useEffect(() => {
    if (expensesData?.data?.meta) {
      setPaginationData({
        count: expensesData.data.meta.total,
        total_pages: expensesData.data.meta.totalPages,
      });
    }
    if (expensesData?.data?.data && Array.isArray(expensesData.data.data)) {
      setTableData(expensesData.data.data);
    } else if (Array.isArray(expensesData?.data)) {
      setTableData(expensesData.data);
    } else {
      setTableData([]);
    }
  }, [expensesData?.data, setPaginationData, setTableData]);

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
    expensesData,
  };
}
