import PropTypes from 'prop-types';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';

import Scrollbar from 'src/components/scrollbar';
import {
  emptyRows,
  TableNoData,
  TableSkeleton,
  TableEmptyRows,
  TableHeadCustom,
  TablePaginationCustomV2,
} from 'src/components/table';

import PatientTableRow from './patient-table-row';
import usePatientsListView from '../../hooks/use-patients-list';

export default function PatientsListView(props) {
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
    patientsData,
  } = usePatientsListView(props);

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
              {patientsData?.isLoading ? (
                [...Array(rowsPerPage)].map((_, index) => (
                  <TableSkeleton key={index} sx={{ height: denseHeight }} />
                ))
              ) : (
                <>
                  {tableData &&
                    tableData?.length > 0 &&
                    tableData?.map((row) => (
                      <PatientTableRow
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

              {tableData?.length === 0 && !patientsData?.isLoading && (
                <TableNoData notFound={tableData?.length < 1} />
              )}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>
      {!patientsData?.isLoading && tableData?.length > 0 && (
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

PatientsListView.propTypes = {
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
