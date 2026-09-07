// MUI
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';

//  components
import Scrollbar from 'src/components/scrollbar';
import {
  emptyRows,
  TableEmptyRows,
  TableHeadCustom,
  TableNoData,
  TablePaginationCustomV2,
  TableSkeleton,
} from 'src/components/table';

//  hooks

import UserTableRow from './user-table-row';
import useUsersListView from '../../hooks/use-user-list';

export default function UsersListView(props) {
  const {
    onEdit,
    onViewDetails,
    onPassword,
    onPermissions,
    onAssignToGroup,
    onDeactivate,
    onDelete,
    onReactivate,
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
    usersData,
  } = useUsersListView(props);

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
              {usersData?.isLoading ? (
                [...Array(rowsPerPage)].map((i, index) => (
                  <TableSkeleton key={index} sx={{ height: denseHeight }} />
                ))
              ) : (
                <>
                  {tableData &&
                    tableData?.length > 0 &&
                    tableData?.map((row) => (
                      <UserTableRow
                        key={row.id}
                        row={row}
                        onEdit={onEdit}
                        onViewDetails={onViewDetails}
                        onPassword={onPassword}
                        onPermissions={onPermissions}
                        onAssignToGroup={onAssignToGroup}
                        onDeactivate={onDeactivate}
                        onDelete={onDelete}
                        onReactivate={onReactivate}
                      />
                    ))}
                </>
              )}

              <TableEmptyRows height={denseHeight} emptyRows={emptyRows(tableData?.length < 1)} />

              {tableData?.length === 0 && !usersData?.isLoading && (
                <TableNoData notFound={tableData?.length < 1} />
              )}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>
      {!usersData?.isLoading && tableData?.length > 0 && (
        <TablePaginationCustomV2
          count={paginationData?.count || tableData?.length}
          page={+page}
          rowsPerPage={rowsPerPage}
          onPageChange={onChangePage}
          onRowsPerPageChange={onChangeRowsPerPage}
        />
      )}
    </>
  );
}
