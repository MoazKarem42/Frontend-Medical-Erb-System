import { useCallback } from 'react';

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
import PageHeader from 'src/components/shared/page-header';
import SearchField from 'src/components/shared/search-field';
import { useSettingsContext } from 'src/components/settings';
import { usePermission } from 'src/hooks/use-permission';

import PatientsPopups from './patients-popup';
import PatientsGridView from './view/patients-grid-view';
import PatientsListView from './view/patients-list-view';
import { usePatientsView } from './hooks/use-patients-view';
import PatientConfirmDialogs from './patient-confirm-dialog';

// ----------------------------------------------------------------------

export default function PatientsView() {
  const { t } = useTranslate();
  const settings = useSettingsContext();
  const { haveAccess } = usePermission('patients');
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
    deletePatientHandler,
  } = usePatientsView();

  const router = useRouter();

  const handleViewDetails = useCallback(
    (patient) => {
      const patientId = patient?._id || patient?.id;
      if (patientId) {
        router.push(paths.dashboard.patients.details(patientId));
      }
    },
    [router]
  );

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader
        title={t('patients.title')}
        rightSection={
          <>
            <ViewToggle view={view} setView={setView} />

            {haveAccess('create') && (
              <Button variant="contained" onClick={() => openModal('create')}>
                <Iconify icon="line-md:plus" width={13} />
                {t('patients.new_patient')}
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
          placeholder={t('patients.search_placeholder')}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />

        <Stack direction="row" gap={1} alignItems="center">
          <FilterBtn onClick={() => openModal('filter', filters)} />
        </Stack>
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <PatientsListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(patient) => openModal('edit', patient)}
          onViewDetails={handleViewDetails}
          onDelete={(patient) => openConfirm('delete', patient)}
        />
      ) : (
        <PatientsGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(patient) => openModal('edit', patient)}
          onViewDetails={handleViewDetails}
          onDelete={(patient) => openConfirm('delete', patient)}
        />
      )}

      {/* Modals */}
      <PatientsPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={updateFilters}
        handleClearFilters={handleClearFilters}
      />

      {/* Confirm Dialogs */}
      <PatientConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deletePatientHandler}
      />
    </Container>
  );
}
