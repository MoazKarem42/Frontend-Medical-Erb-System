import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';

import Iconify from 'src/components/iconify';
import NoDataFound from 'src/components/shared/no-data-found';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';

import MedicalRecordCard from './medical-record-card';
import useMedicalRecordsGridView from '../../hooks/use-grid-view';

const MedicalRecordsGridView = ({
  searchValue,
  filters,
  sort,
  onEdit,
  onViewDetails,
  onDelete,
  onRestore,
  debouncedSearchValue,
}) => {
  const theme = useTheme();

  const { t, resultsToShow, isLoading, isFetching, recordsData, handleLoadMore } =
    useMedicalRecordsGridView({
      searchValue,
      filters,
      sort,
      debouncedSearchValue,
    });

  const totalPages =
    recordsData?.data?.meta?.totalPages ||
    recordsData?.meta?.totalPages ||
    1;
  const currentPage =
    recordsData?.data?.meta?.page ||
    recordsData?.meta?.page ||
    1;

  return (
    <>
      <Grid spacing={2} container>
        {isLoading && !isFetching && (
          <Grid size={12}>
            <LoaderOverlay height="100%" />
          </Grid>
        )}

        {!isLoading &&
          !isFetching &&
          resultsToShow?.length > 0 &&
          resultsToShow.map((row) => (
            <Grid key={row._id || row.id} size={{ xs: 12, md: 6, lg: 4 }}>
              <MedicalRecordCard
                {...{
                  row,
                  onEdit,
                  onViewDetails,
                  onDelete,
                  onRestore,
                }}
              />
            </Grid>
          ))}

        {resultsToShow?.length === 0 && !isLoading && !isFetching && (
          <NoDataFound title={t('medical_records.not_found') || 'No medical records found'} />
        )}
      </Grid>

      {totalPages > currentPage && resultsToShow?.length > 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5, mb: 3 }}>
          <Button
            variant="outlined"
            onClick={handleLoadMore}
            sx={{
              gap: 0.5,
              boxShadow: theme.customShadows.primary,
              bgcolor: theme.palette.background.paper,
              borderColor: theme.palette.system?.greyLight || 'divider',
            }}
          >
            {t('common.load_more')}
            {(isLoading || isFetching) && <Iconify icon="codex:loader" />}
          </Button>
        </Box>
      )}
    </>
  );
};

MedicalRecordsGridView.propTypes = {
  searchValue: PropTypes.string,
  debouncedSearchValue: PropTypes.string,
  filters: PropTypes.object,
  sort: PropTypes.object,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onRestore: PropTypes.func.isRequired,
};

export default MedicalRecordsGridView;
