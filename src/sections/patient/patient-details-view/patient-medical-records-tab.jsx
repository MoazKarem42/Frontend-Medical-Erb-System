import PropTypes from 'prop-types';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import Button from '@mui/material/Button';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import EmptyContent from 'src/components/empty-content';
import { LoadingScreen } from 'src/components/loading-screen';
import { TablePaginationCustomV2 } from 'src/components/table';

import MedicalRecordCard from 'src/sections/medical-record/view/medical-records-grid-view/medical-record-card';

import { tabEmptyContentStyle } from './style';
import { GRID_ROWS_PER_PAGE_OPTIONS } from '@/constants/helpers';

// ----------------------------------------------------------------------

export default function PatientMedicalRecordsTab({
  records,
  isLoading,
  onCreate,
  onView,
  onEdit,
  onDelete,
  onRestore,
}) {
  const { t } = useTranslate();

  
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);


  useEffect(() => {
    const totalPages = Math.ceil(records.length / rowsPerPage);
    if (page > totalPages && totalPages > 0) {
      setPage(1);
    }
  }, [records.length, rowsPerPage, page]);

  const handlePageChange = useCallback((event, newPage) => {
    setPage(newPage);
  }, []);

  const handleRowsPerPageChange = useCallback((event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(1);
  }, []);

  const paginatedRecords = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return records.slice(start, start + rowsPerPage);
  }, [records, page, rowsPerPage]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (records.length === 0) {
    return (
      <EmptyContent
        filled
        title={t('medical_records.not_found') || 'No medical records found'}
        sx={tabEmptyContentStyle}
      />
    );
  }

  return (
    <Box>
      <Grid container spacing={2.5}>
        {paginatedRecords.map((record) => (
          <Grid key={record._id || record.id} size={{ xs: 12, md: 6, lg: 4 }}>
            <MedicalRecordCard
              row={record}
              onViewDetails={onView}
              onEdit={onEdit}
              onDelete={onDelete}
              onRestore={onRestore}
            />
          </Grid>
        ))}
      </Grid>

      {records.length > 0 && (
        <TablePaginationCustomV2
          count={records.length}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
          rowsPerPageOptions={GRID_ROWS_PER_PAGE_OPTIONS}
          sx={{ mt: 2 }}
        />
      )}
    </Box>
  );
}

PatientMedicalRecordsTab.propTypes = {
  records: PropTypes.array.isRequired,
  isLoading: PropTypes.bool,
  onCreate: PropTypes.func.isRequired,
  onView: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onRestore: PropTypes.func.isRequired,
};
