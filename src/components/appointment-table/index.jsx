import { useGetAllAppointments } from '@/services/appointments/queries';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import i18next from 'i18next';
import { useEffect, useMemo, useState } from 'react';
import Scrollbar from 'src/components/scrollbar';
import {
  emptyRows,
  TableEmptyRows,
  TableHeadCustom,
  TableNoData,
  TablePaginationCustomV2,
  TableSkeleton,
  useTable,
} from 'src/components/table';
import AppointmentTableRow from './appointments-table-row';
import { useTranslate } from '@/locales';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function AppointmentsListView({
  lead_id,
  onCancelClicked,
  onEditClicked,
  onViewDetailsClicked,
  onDeleteClicked,
  handleChangeStatus,
  setAppointmentDetailsModal,
  sortDir,
  sortBy,
  filters,
  searchValue = '',
  debouncedSearchValue = '',
}) {
  const {
    dense,
    order,
    page,
    setPage,
    orderBy,
    rowsPerPage,
    selected,
    onSelectRow,
    onSelectAllRows,
    onSort,
    onChangePage,
    onChangeDense,
    onChangeRowsPerPage,
    onResetPage,
    paginationData,
    setPaginationData,
    applySorting,
    tableData,
    setTableData,
  } = useTable({
    defaultOrderBy: 'username',
  });

  const { t } = useTranslate();

  const TABLE_HEAD = [
    { id: 'dateandtime', label: t('appointments.table.date_time'), width: 220 },
    { id: 'branch', label: t('appointments.table.branches'), width: 220 },
    { id: 'assignename', label: t('appointments.table.assignee_name'), width: 178 },
    { id: 'mode', label: t('appointments.table.mode'), width: 143 },
    { id: 'leadname', label: t('appointments.table.lead_name'), width: 178 },
    { id: 'status', label: t('appointments.table.status'), width: 128 },
    { id: '', width: 30 },
  ];

  const denseHeight = dense ? 60 : 80;

  useEffect(() => {
    if (searchValue !== null && searchValue !== undefined) {
      setPage(1);
    }
  }, [searchValue]);

  useEffect(() => {
    setPage(1);
  }, [sortBy, sortDir]);

  const queryEnabled = page === 1 || !debouncedSearchValue;
  const queryPage = debouncedSearchValue ? 1 : page;

  const params = useMemo(() => {
    const baseParams = {
      page: queryPage,
      page_size: rowsPerPage,
      search: debouncedSearchValue || '',
      ...(sortBy && { sort_by: sortBy }),
      ...(sortBy && sortDir && { sort_dir: sortDir }),
      ...(lead_id ? { lead_id } : {}),
      ...filters,
    };

    const cleanedParams = {};

    Object.entries(baseParams).forEach(([key, value]) => {
      if (value !== '' && value !== undefined && value !== null) {
        cleanedParams[key] = value;
      }
    });

    return cleanedParams;
  }, [queryPage, rowsPerPage, sortBy, sortDir, lead_id, filters, debouncedSearchValue]);

  const enabled = page > 0 && rowsPerPage > 0 && queryEnabled;

  const { isLoading, data: appointmentsData } = useGetAllAppointments(
    i18next.language,
    enabled,
    params
  );

  useEffect(() => {
    if (appointmentsData) {
      setPaginationData({
        count: appointmentsData?.count,
        previous: appointmentsData?.previous,
        total_pages: appointmentsData?.total_pages,
        next: appointmentsData?.next,
      });

      setTableData(appointmentsData?.results || []);
    }
  }, [appointmentsData, setPaginationData, setTableData]);

  return (
    <>
      <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
        <Scrollbar>
          <Table size={dense ? 'small' : 'medium'} sx={{ minWidth: 960 }}>
            <TableHeadCustom
              order={order}
              orderBy={orderBy}
              headLabel={TABLE_HEAD}
              rowCount={tableData.length}
              numSelected={selected.length}
              // onSort={onSort}
              data={tableData}
              // onSort={applySorting}
            />
            <TableBody>
              {isLoading ? (
                [...Array(rowsPerPage)].map((_, index) => (
                  <TableSkeleton key={index} sx={{ height: denseHeight }} />
                ))
              ) : (
                <>
                  {tableData &&
                    tableData?.length > 0 &&
                    tableData.map((row) => (
                      <AppointmentTableRow
                        key={row.id}
                        row={row}
                        onCancelClicked={onCancelClicked}
                        onDeleteClicked={onDeleteClicked}
                        onEditClicked={onEditClicked}
                        onViewDetailsClicked={onViewDetailsClicked}
                        handleChangeStatus={handleChangeStatus}
                        setAppointmentDetailsModal={setAppointmentDetailsModal}
                      />
                    ))}
                </>
              )}

              <TableEmptyRows height={denseHeight} emptyRows={emptyRows(tableData?.length < 1)} />

              <TableNoData notFound={tableData?.length < 1} />
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>

      {/* //======= start pagination ======== */}
      <TablePaginationCustomV2
        count={paginationData?.count || tableData?.length}
        page={+page}
        rowsPerPage={rowsPerPage}
        onPageChange={onChangePage}
        onRowsPerPageChange={onChangeRowsPerPage}
      />
    </>
  );
}
