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

import ClinicConfirmDialogs from './clinic-confirm-dialog';
import ClinicsPopups from './clinics-popup';
import { useClinicsView } from './hooks/use-clinics-view';
import ClinicsGridView from './view/clinics-grid-view';
import ClinicsListView from './view/clinics-list-view';

// ----------------------------------------------------------------------

export default function ClinicsView() {
  const { t } = useTranslate();
  const settings = useSettingsContext();
  const { haveAccess } = usePermission('clinics');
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
    deactivateClinicHandler,
    deleteClinicHandler,
    reactivateClinicHandler,
  } = useClinicsView();

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader
        title={t('clinics.title')}
        rightSection={
          <>
            <ViewToggle view={view} setView={setView} />

            {haveAccess('create') && (
              <Button variant="contained" onClick={() => openModal('create')}>
                <Iconify icon="line-md:plus" width={13} />
                {t('clinics.new_clinic')}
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
          placeholder={t('clinics.search_placeholder')}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />

        <Stack direction="row" gap={1} alignItems="center">
          <FilterBtn onClick={() => openModal('filter', filters)} />
        </Stack>
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <ClinicsListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(clinic) => openModal('edit', clinic)}
          onViewDetails={(clinic) => openModal('details', clinic)}
          onDeactivate={(clinic) => openConfirm('deactivate', clinic)}
          onDelete={(clinic) => openConfirm('delete', clinic)}
          onReactivate={reactivateClinicHandler}
        />
      ) : (
        <ClinicsGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(clinic) => openModal('edit', clinic)}
          onViewDetails={(clinic) => openModal('details', clinic)}
          onDeactivate={(clinic) => openConfirm('deactivate', clinic)}
          onDelete={(clinic) => openConfirm('delete', clinic)}
          onReactivate={reactivateClinicHandler}
        />
      )}

      {/* Modals */}
      <ClinicsPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={updateFilters}
        handleClearFilters={handleClearFilters}
      />

      {/* Confirm Dialogs */}
      <ClinicConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteClinicHandler}
        onDeactivate={deactivateClinicHandler}
        onReactivate={reactivateClinicHandler}
      />
    </Container>
  );
}
