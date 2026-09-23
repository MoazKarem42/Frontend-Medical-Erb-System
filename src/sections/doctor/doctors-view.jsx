// import from mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import ViewToggle from 'src/components/view-toggle';
import FilterBtn from 'src/components/shared/filter-btn';
// import from components
import PageHeader from 'src/components/shared/page-header';
import SearchField from 'src/components/shared/search-field';
import { useSettingsContext } from 'src/components/settings';
import { usePermission } from 'src/hooks/use-permission';

import DoctorsPopups from './doctors-popup';
import DoctorsGridView from './view/doctors-grid-view';
import DoctorsListView from './view/doctors-list-view';
import { useDoctorsView } from './hooks/use-doctors-view';
import DoctorConfirmDialogs from './doctor-confirm-dialog';

// ----------------------------------------------------------------------

export default function DoctorsView() {
  const router = useRouter();
  const { t } = useTranslate();
  const settings = useSettingsContext();
  const { haveAccess } = usePermission('doctors');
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
    deleteDoctorHandler,
  } = useDoctorsView();

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader
        title={t('doctors.title')}
        rightSection={
          <>
            <ViewToggle view={view} setView={setView} />

            {haveAccess('create') && (
              <Button variant="contained" onClick={() => openModal('create')}>
                <Iconify icon="line-md:plus" width={13} />
                {t('doctors.new_doctor')}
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
          placeholder={t('doctors.search_placeholder')}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />

        <Stack direction="row" gap={1} alignItems="center">
          <FilterBtn onClick={() => openModal('filter', filters)} />
        </Stack>
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <DoctorsListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(doctor) => openModal('edit', doctor)}
          onViewDetails={(doctor) => router.push(paths.dashboard.doctors.details(doctor._id || doctor.id))}
          onDelete={(doctor) => openConfirm('delete', doctor)}
        />
      ) : (
        <DoctorsGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(doctor) => openModal('edit', doctor)}
          onViewDetails={(doctor) => router.push(paths.dashboard.doctors.details(doctor._id || doctor.id))}
          onDelete={(doctor) => openConfirm('delete', doctor)}
        />
      )}

      {/* Modals */}
      <DoctorsPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={updateFilters}
        handleClearFilters={handleClearFilters}
      />

      {/* Confirm Dialogs */}
      <DoctorConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteDoctorHandler}
      />
    </Container>
  );
}
