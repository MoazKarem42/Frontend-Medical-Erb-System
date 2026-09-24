// import from mui
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';

// import from components
import PageHeader from '@/components/shared/page-header';
import SearchField from '@/components/shared/search-field';
import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';
import FilterBtn from 'src/components/shared/filter-btn';
import ViewToggle from 'src/components/view-toggle';
import { useTranslate } from 'src/locales';
import { usePermission } from 'src/hooks/use-permission';

import BranchConfirmDialogs from './branch-confirm-dialog';
import BranchesPopups from './branches-popup';
import { useBranchesView } from './hooks/use-branches-view';
import BranchesGridView from './view/branches-grid-view';
import BranchesListView from './view/branches-list-view';

// ----------------------------------------------------------------------

export default function BranchesView() {
  const { t } = useTranslate();
  const settings = useSettingsContext();
  const { haveAccess } = usePermission('branches');
  const {
    view,
    setView,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    sort,
    modal,
    confirm,
    loading,
    filters,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    updateFilters,
    handleClearFilters,
    deleteBranchHandler,
  } = useBranchesView();

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader
        title={t('branches.title')}
        rightSection={
          <>
            <ViewToggle view={view} setView={setView} />

            {haveAccess('create') && (
              <Button variant="contained" onClick={() => openModal('create')}>
                <Iconify icon="line-md:plus" width={13} />
                {t('branches.new_branch')}
              </Button>
            )}
          </>
        }
      />

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'system.greyLight' }} />

      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <SearchField
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          placeholder={t('branches.search_placeholder')}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />

        <Stack direction="row" gap={1} alignItems="center">
          <FilterBtn onClick={() => openModal('filter', filters)} />
        </Stack>
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <BranchesListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(branch) => openModal('edit', branch)}
          onViewDetails={(branch) => openModal('details', branch)}
          onDelete={(branch) => openConfirm('delete', branch)}
        />
      ) : (
        <BranchesGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(branch) => openModal('edit', branch)}
          onViewDetails={(branch) => openModal('details', branch)}
          onDelete={(branch) => openConfirm('delete', branch)}
        />
      )}

      {/* Modals */}
      <BranchesPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={updateFilters}
        handleClearFilters={handleClearFilters}
      />

      {/* Confirm Dialogs */}
      <BranchConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteBranchHandler}
      />
    </Container>
  );
}
