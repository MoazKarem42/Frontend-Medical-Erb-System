// Import from MUI
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';

// Import from Components
import Scrollbar from 'src/components/scrollbar';
import {
  emptyRows,
  TableEmptyRows,
  TableHeadCustom,
  TableNoData,
  TablePaginationCustomV2,
  TableSkeleton,
} from 'src/components/table';

// Import from Local Files
import ToDoListTableRow from './to-do-table-row';
import { useToDoListTableView } from '../../hooks/use-todo-list-table';

export default function ToDoListView(props) {
  const {
    onDeleteClicked,
    onEditClicked,
    handleChangePriority,
    handleChangeStatus,
    onViewDetailsClicked,
    filters,
    debouncedSearchValue,
    sortBy,
    view,
  } = props;

  const {
    TABLE_HEAD,
    dense,
    order,
    page,
    orderBy,
    rowsPerPage,
    selected,
    onChangePage,
    onChangeRowsPerPage,
    paginationData,
    tableData,
    denseHeight,
    isLoading,
  } = useToDoListTableView({
    filters,
    debouncedSearchValue,
    sortBy,
    view,
  });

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
              data={tableData}
            />

            <TableBody>
              {isLoading ? (
                [...Array(rowsPerPage)].map((i, index) => (
                  <TableSkeleton key={index} sx={{ height: denseHeight }} />
                ))
              ) : (
                <>
                  {tableData &&
                    tableData?.length > 0 &&
                    tableData?.map((row) => (
                      <ToDoListTableRow
                        key={row.id}
                        row={row}
                        onDeleteClicked={onDeleteClicked}
                        onEditClicked={onEditClicked}
                        handleChangePriority={handleChangePriority}
                        handleChangeStatus={handleChangeStatus}
                        onViewDetailsClicked={onViewDetailsClicked}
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
