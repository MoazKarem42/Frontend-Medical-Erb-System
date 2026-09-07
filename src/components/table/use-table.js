import { useCallback, useMemo, useState } from 'react';

// ----------------------------------------------------------------------

export default function useTable(props) {
  const [tableData, setTableData] = useState([]);

  const [dense, setDense] = useState(!!props?.defaultDense);

  const [page, setPage] = useState(props?.defaultCurrentPage || 1);

  const [paginationData, setPaginationData] = useState(props?.paginationData || 1);

  const [orderBy, setOrderBy] = useState(props?.defaultOrderBy || 'name');

  const [rowsPerPage, setRowsPerPage] = useState(props?.defaultRowsPerPage || 10);

  const [order, setOrder] = useState(props?.defaultOrder || 'asc');

  const [selected, setSelected] = useState(props?.defaultSelected || []);
  // Sorting function
  // const sortData = useCallback((data, orderBy, order) => {

  //   return [...data].sort((a, b) => {
  //     if (a[orderBy] < b[orderBy]) {
  //       return order === 'asc' ? -1 : 1;
  //     }
  //     if (a[orderBy] > b[orderBy]) {
  //       return order === 'asc' ? 1 : -1;
  //     }
  //     return 0;
  //   });
  // }, [orderBy, order]);
  const denseHeight = useMemo(() => dense ? 60 : 80, [dense]);

  const sortData = (data, orderBy, order) => {
    if (!orderBy) return data;

    return [...data].sort((a, b) => {
      const aValue = a[orderBy] ?? '';
      const bValue = b[orderBy] ?? '';

      if (aValue < bValue) return order === 'asc' ? -1 : 1;
      if (aValue > bValue) return order === 'asc' ? 1 : -1;
      return 0;
    });
  };


  // Function to sort and update data
  const applySorting = useCallback((data) => {
    return sortData(data, orderBy, order);
  }, [sortData, orderBy, order]);

  // Handle sorting column click
  const onSort = useCallback(
    (id, data) => {

      if (id !== '') {
        setOrder((prevOrder) => (orderBy === id && prevOrder === 'asc' ? 'desc' : 'asc'));
        setOrderBy(id);
        setTableData(sortData(data, id, order))

      }

    },
    [orderBy, order]
  );
  const onSelectRow = useCallback(
    (inputValue) => {
      const newSelected = selected.includes(inputValue)
        ? selected.filter((value) => value !== inputValue)
        : [...selected, inputValue];
      setSelected(newSelected);
    },
    [selected]
  );


  const onChangeRowsPerPage = useCallback((event) => {
    setPage(1);
    setRowsPerPage(parseInt(event.target.value, 10));
  }, []);

  const onChangeDense = useCallback((event) => {
    setDense(event.target.checked);
  }, []);

  const onSelectAllRows = useCallback((checked, inputValue) => {
    if (checked) {
      setSelected(inputValue);
      return;
    }
    setSelected([]);
  }, []);

  const onChangePage = useCallback((event, newPage) => {
    setPage(newPage);
  }, []);

  const onResetPage = useCallback(() => {
    setPage(1);
  }, []);

  const onUpdatePageDeleteRow = useCallback(
    (totalRowsInPage) => {
      setSelected([]);
      if (page) {
        if (totalRowsInPage < 2) {
          setPage(page - 1);
        }
      }
    },
    [page]
  );

  const onUpdatePageDeleteRows = useCallback(
    ({ totalRows, totalRowsInPage, totalRowsFiltered }) => {
      const totalSelected = selected.length;

      setSelected([]);

      if (page) {
        if (totalSelected === totalRowsInPage) {
          setPage(page - 1);
        } else if (totalSelected === totalRowsFiltered) {
          setPage(1);
        } else if (totalSelected > totalRowsInPage) {
          const newPage = Math.ceil((totalRows - totalSelected) / rowsPerPage) - 1;
          setPage(newPage);
        }
      }
    },
    [page, rowsPerPage, selected.length]
  );


  return {
    dense,
    denseHeight,
    order,
    page,
    orderBy,
    rowsPerPage,
    //
    selected,
    onSelectRow,
    onSelectAllRows,
    //
    onSort,
    onChangePage,
    onChangeDense,
    onResetPage,
    onChangeRowsPerPage,
    onUpdatePageDeleteRow,
    onUpdatePageDeleteRows,
    //
    setPage,
    setDense,
    setOrder,
    setOrderBy,
    setSelected,
    setRowsPerPage,
    paginationData,
    setPaginationData,
    applySorting,
    tableData,
    setTableData

  };
}
