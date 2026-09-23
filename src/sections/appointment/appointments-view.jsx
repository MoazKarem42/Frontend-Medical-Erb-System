import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import ViewToggle from 'src/components/view-toggle';
import FilterBtn from 'src/components/shared/filter-btn';
import PageHeader from 'src/components/shared/page-header';
import SearchField from 'src/components/shared/search-field';
import { useSettingsContext } from 'src/components/settings';

import { usePermission } from '@/hooks/use-permission';

import AppointmentsPopups from './appointments-popup';
import AppointmentsGridView from './view/appointments-grid-view';
import AppointmentsListView from './view/appointments-list-view';
import AppointmentSummaryCards from './appointment-summary-cards';
import { useAppointmentsView } from './hooks/use-appointments-view';
import AppointmentConfirmDialogs from './appointment-confirm-dialog';

// ----------------------------------------------------------------------

export default function AppointmentsView({ appointmentData = null }) {
  const { t } = useTranslate();
  const settings = useSettingsContext();
  const { haveAccess: haveAccessAppointments } = usePermission('appointments');
  const { haveAccess: haveAccessMedicalRecords } = usePermission('medicalRecords');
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
    deleteAppointmentHandler,
    hasConfirmedAppointments,
  } = useAppointmentsView(appointmentData);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader
        title={t('appointments.title')}
        rightSection={
          <>
            <ViewToggle view={view} setView={setView} />

            {hasConfirmedAppointments && haveAccessMedicalRecords('create') && (
              <Button
                variant="outlined"
                color="primary"
                startIcon={<Iconify icon="solar:document-add-bold" width={18} />}
                onClick={() => openModal('quick_medical_record')}
              >
                {t('appointments.quick_medical_record') || 'Quick Medical Record'}
              </Button>
            )}

            {haveAccessAppointments('create') && (
              <Button variant="contained" onClick={() => openModal('create')}>
                <Iconify icon="line-md:plus" width={13} />
                {t('appointments.new_appointment')}
              </Button>
            )}
          </>
        }
      />

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'system.greyLight' }} />

      <AppointmentSummaryCards filters={filters} />

      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <SearchField
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          placeholder={t('appointments.search_placeholder')}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />

        <Stack direction="row" gap={1} alignItems="center">
          <FilterBtn onClick={() => openModal('filter', filters)} />
        </Stack>
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <AppointmentsListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(appointment) => openModal('edit', appointment)}
          onViewDetails={(appointment) => openModal('details', appointment)}
          onDelete={(appointment) => openConfirm('delete', appointment)}
        />
      ) : (
        <AppointmentsGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(appointment) => openModal('edit', appointment)}
          onViewDetails={(appointment) => openModal('details', appointment)}
          onDelete={(appointment) => openConfirm('delete', appointment)}
        />
      )}

      {/* Modals */}
      <AppointmentsPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={updateFilters}
        handleClearFilters={handleClearFilters}
      />

      {/* Confirm Dialogs */}
      <AppointmentConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteAppointmentHandler}
      />
    </Container>
  );
}

AppointmentsView.propTypes = {
  appointmentData: PropTypes.object,
};
