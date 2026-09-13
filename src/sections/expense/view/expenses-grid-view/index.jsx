import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';

import Iconify from 'src/components/iconify';
import NoDataFound from 'src/components/shared/no-data-found';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';

import ExpenseCard from './expense-card';
import useExpensesGridView from '../../hooks/use-grid-view';

// ----------------------------------------------------------------------

const ExpensesGridView = ({
  searchValue,
  filters,
  sort,
  onEdit,
  onViewDetails,
  onDelete,
  debouncedSearchValue,
}) => {
  const theme = useTheme();

  const { t, resultsToShow, isLoading, isFetching, expensesData, handleLoadMore } =
    useExpensesGridView({
      searchValue,
      filters,
      sort,
      debouncedSearchValue,
    });

  const totalPages =
    expensesData?.data?.meta?.totalPages ||
    expensesData?.meta?.totalPages ||
    1;
  const currentPage =
    expensesData?.data?.meta?.page ||
    expensesData?.meta?.page ||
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
            <Grid key={row._id || row.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <ExpenseCard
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
          <NoDataFound title={t('expenses.not_found') || 'No expenses found'} />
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
            {t('common.load_more') || 'Load More'}
            {(isLoading || isFetching) && <Iconify icon="codex:loader" />}
          </Button>
        </Box>
      )}
    </>
  );
};

ExpensesGridView.propTypes = {
  debouncedSearchValue: PropTypes.string,
  filters: PropTypes.object,
  onDelete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  searchValue: PropTypes.string,
  sort: PropTypes.object,
};

export default ExpensesGridView;
