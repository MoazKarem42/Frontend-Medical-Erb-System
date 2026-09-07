// from mui
import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material';

// from components
import Iconify from '@/components/iconify';
import NoDataFound from '@/components/shared/no-data-found';
import LoaderOverlay from '@/components/shared/LoaderOverlay';
import UserCard from './user-card';
import useUsersGridView from '../../hooks/use-grid-view';

// from hooks

const UsersGridView = ({
  searchValue,
  filters,
  sort,
  onEdit,
  onViewDetails,
  onPassword,
  onPermissions,
  onAssignToGroup,
  onDeactivate,
  onDelete,
  onReactivate,
  debouncedSearchValue,
}) => {
  const theme = useTheme();

  const { t, resultsToShow, isLoading, isFetching, usersData, handleLoadMore } = useUsersGridView({
    searchValue,
    filters,
    sort,
    debouncedSearchValue,
  });

  return (
    <>
      <Grid spacing={2} container>
        {/* {usersData}         */}

        {isLoading && !isFetching && (
          <Grid size={12}>
            <LoaderOverlay height="100%" />
          </Grid>
        )}

        {!isLoading &&
          !isFetching &&
          resultsToShow?.length > 0 &&
          resultsToShow?.map((row) => (
            <Grid key={row.id} size={{ xs: 12, md: 6, lg: 4 }}>
              <UserCard
                {...{
                  row,
                  onEdit,
                  onViewDetails,
                  onPassword,
                  onPermissions,
                  onAssignToGroup,
                  onDeactivate,
                  onDelete,
                  onReactivate,
                }}
              />
            </Grid>
          ))}

        {resultsToShow?.length === 0 && !isLoading && !isFetching && (
          <NoDataFound title={t('users.not_found')} />
        )}
      </Grid>

      {usersData?.next && resultsToShow?.length > 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5, mb: 3 }}>
          <Button
            variant="outlined"
            onClick={handleLoadMore}
            bgcolor={theme.palette.background.paper}
            borderColor={theme.palette.system.greyLight}
            sx={{
              gap: 0.5,
              boxShadow: theme.customShadows.primary,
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

export default UsersGridView;
