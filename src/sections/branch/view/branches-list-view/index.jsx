// MUI
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';

// components
import Scrollbar from 'src/components/scrollbar';
import {
  emptyRows,
  TableEmptyRows,
  TableHeadCustom,
  TableNoData,
  TablePaginationCustomV2,
  TableSkeleton,
} from 'src/components/table';

import BranchTableRow from './branch-table-row';
import useBranchesListView from '../../hooks/use-branch-list';

export default function BranchesListView(props) {
  const { onEdit, onViewDetails, onDelete } = props;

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
    branchesData,
  } = useBranchesListView(props);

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
              {branchesData?.isLoading ? (
                [...Array(rowsPerPage)].map((_, index) => (
                  <TableSkeleton key={index} sx={{ height: denseHeight }} />
                ))
              ) : (
                <>
                  {tableData &&
                    tableData?.length > 0 &&
                    tableData?.map((row) => (
                      <BranchTableRow
                        key={row._id}
                        row={row}
                        onEdit={onEdit}
                        onViewDetails={onViewDetails}
                        onDelete={onDelete}
                      />
                    ))}
                </>
              )}

              <TableEmptyRows height={denseHeight} emptyRows={emptyRows(tableData?.length < 1)} />

              {tableData?.length === 0 && !branchesData?.isLoading && (
                <TableNoData notFound={tableData?.length < 1} />
              )}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>
      {!branchesData?.isLoading && tableData?.length > 0 && (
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
