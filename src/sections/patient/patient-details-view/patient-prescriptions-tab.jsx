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

import PrescriptionCard from 'src/sections/prescription/view/prescriptions-grid-view/prescription-card';

import { tabEmptyContentStyle } from './style';
import { GRID_ROWS_PER_PAGE_OPTIONS } from '@/constants/helpers';

// ----------------------------------------------------------------------

export default function PatientPrescriptionsTab({
  prescriptions,
  isLoading,
  onCreate,
  onView,
  onEdit,
  onDelete,
  onWhatsApp,
}) {
  const { t } = useTranslate();

  // Pagination state
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Reset page if it exceeds total pages
  useEffect(() => {
    const totalPages = Math.ceil(prescriptions.length / rowsPerPage);
    if (page > totalPages && totalPages > 0) {
      setPage(1);
    }
  }, [prescriptions.length, rowsPerPage, page]);

  const handlePageChange = useCallback((event, newPage) => {
    setPage(newPage);
  }, []);

  const handleRowsPerPageChange = useCallback((event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(1);
  }, []);

  const paginatedPrescriptions = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return prescriptions.slice(start, start + rowsPerPage);
  }, [prescriptions, page, rowsPerPage]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (prescriptions.length === 0) {
    return (
      <EmptyContent
        filled
        title={t('prescriptions.not_found') || 'No prescriptions found'}
        sx={tabEmptyContentStyle}
      />
    );
  }

  return (
    <Box>
      <Grid container spacing={2.5}>
        {paginatedPrescriptions.map((prescription) => (
          <Grid key={prescription._id || prescription.id} size={{ xs: 12, md: 6, lg: 4 }}>
            <PrescriptionCard
              row={prescription}
              onViewDetails={onView}
              onEdit={onEdit}
              onDelete={onDelete}
              onWhatsApp={onWhatsApp}
            />
          </Grid>
        ))}
      </Grid>

      {prescriptions.length > 0 && (
        <TablePaginationCustomV2
          count={prescriptions.length}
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

PatientPrescriptionsTab.propTypes = {
  prescriptions: PropTypes.array.isRequired,
  isLoading: PropTypes.bool,
  onCreate: PropTypes.func.isRequired,
  onView: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onWhatsApp: PropTypes.func.isRequired,
};
