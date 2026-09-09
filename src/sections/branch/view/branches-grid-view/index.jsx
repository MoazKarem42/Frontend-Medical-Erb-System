import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material';

import Iconify from '@/components/iconify';
import NoDataFound from '@/components/shared/no-data-found';
import LoaderOverlay from '@/components/shared/LoaderOverlay';
import BranchCard from './branch-card';
import useBranchesGridView from '../../hooks/use-grid-view';

const BranchesGridView = ({
  searchValue,
  filters,
  sort,
  onEdit,
  onViewDetails,
  onDelete,
  debouncedSearchValue,
}) => {
  const theme = useTheme();

  const { t, resultsToShow, isLoading, isFetching, branchesData, handleLoadMore } =
    useBranchesGridView({
      searchValue,
      filters,
      sort,
      debouncedSearchValue,
    });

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
          resultsToShow?.map((row) => (
            <Grid key={row._id} size={{ xs: 12, md: 6, lg: 4 }}>
              <BranchCard
                {...{
                  row,
                  onEdit,
                  onViewDetails,
                  onDelete,
                }}
              />
            </Grid>
          ))}

        {resultsToShow?.length === 0 && !isLoading && !isFetching && (
          <NoDataFound title={t('branches.not_found')} />
        )}
      </Grid>

      {branchesData?.meta?.totalPages > branchesData?.meta?.page && resultsToShow?.length > 0 && (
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

export default BranchesGridView;
