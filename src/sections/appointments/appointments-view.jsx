// Third-party

// MUI
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

// Auth
import { useAuthContext } from '@/auth/hooks';

// Services
import { useToggleUtilityAppEnabledMutation } from '@/services/tenants/queries';

// Components
import Iconify from 'src/components/iconify';
import FilterBtn from 'src/components/shared/filter-btn';
import SortBtn from 'src/components/shared/sort-btn';
import SearchField from 'src/components/shared/search-field';
import ViewToggle from 'src/components/view-toggle';
import { useSettingsContext } from 'src/components/settings';
import AppointmentsListView from '@/components/appointment-table';

// Hooks
import { useAppointmentsView } from './hooks/use-appointments-view';

// Local
import AppointmentsCalendarView from './view/appointments-calendar-view';
import AppointmentsConfirmDialogs from './appointments-confirm-dialog';
import AppointmentPopups from './appointments-popup';
import {
  appointmentsViewDividerSx,
  appointmentsViewFiltersRowSx,
  appointmentsViewNewButtonSx,
  appointmentsViewSearchFieldSx,
  getAppointmentsViewUtilityToggleSx,
  appointmentsViewUtilityToggleLabelSx,
  appointmentsViewUtilityToggleTextSx,
} from './styles';
import { useTranslate } from '@/locales';

// ----------------------------------------------------------------------

export default function AppointmentView() {
  const { t } = useTranslate();
  const settings = useSettingsContext();

  const {
    view,
    modal,
    confirm,
    loading,
    filters,
    canAddAppointment,
    searchValue,
    debouncedSearchValue,
    setSearchValue,
    setView,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    updateFilters,
    handleClearFilters,
    handleCancelAppointment,
    handleChangeStatus,
    sortBy,
    sortDir,
    handleSortByChange,
    handleSortDirChange,
  } = useAppointmentsView();

  const { user } = useAuthContext();
  const toggleUtilityAppMutation = useToggleUtilityAppEnabledMutation();

  const isUtilityAppEnabled = Boolean(user?.tenantFeatures?.is_utility_app_enabled);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography variant="h5">{t('appointments.title')}</Typography>

        <Stack spacing={{ xs: 1.5, sm: 2.25 }}>
          <Stack
            direction="row"
            gap={1.5}
            alignItems="center"
            flexWrap="wrap"
            justifyContent="flex-end"
          >
            <ViewToggle {...{ view, setView }} noGridView showCalendarView />

            {canAddAppointment && (
              <Button
                variant="contained"
                color="primary"
                sx={appointmentsViewNewButtonSx}
                onClick={() => openModal('create')}
              >
                <Iconify icon="line-md:plus" width={13} height={13} />
                {t('appointments.new_appointment')}
              </Button>
            )}
          </Stack>

          <Tooltip
            title={t(
              'appointments.utility_tooltip',
              'When enabled, appointments are confirmed automatically through your WhatsApp utility integration. Turn off to confirm utilities manually.'
            )}
            placement="bottom"
            enterTouchDelay={0}
          >
            <Box
              component="span"
              sx={(theme) => getAppointmentsViewUtilityToggleSx(theme, isUtilityAppEnabled)}
            >
              <FormControlLabel
                labelPlacement="start"
                sx={{
                  ...appointmentsViewUtilityToggleLabelSx,
                  cursor: toggleUtilityAppMutation.isPending ? 'wait' : 'pointer',
                }}
                control={
                  <Switch
                    size="small"
                    checked={isUtilityAppEnabled}
                    disabled={toggleUtilityAppMutation.isPending}
                    onChange={(e) => toggleUtilityAppMutation.mutate(e.target.checked)}
                    inputProps={{
                      'aria-label': t(
                        'appointments.auto_whatsapp_aria',
                        'Toggle automatic WhatsApp utility confirmation for appointments'
                      ),
                    }}
                  />
                }
                label={
                  <Stack direction="row" alignItems="center" spacing={0.75} sx={{ pr: 0.25 }}>
                    <Iconify
                      icon="logos:whatsapp-icon"
                      width={18}
                      height={18}
                      sx={{ flexShrink: 0 }}
                    />
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      color="text.primary"
                      sx={appointmentsViewUtilityToggleTextSx}
                    >
                      {t('appointments.auto_utility_confirm')}
                    </Typography>
                  </Stack>
                }
              />
            </Box>
          </Tooltip>
        </Stack>
      </Stack>

      <Box sx={appointmentsViewDividerSx} />

      {view === 'list' && (
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={appointmentsViewFiltersRowSx}
        >
          <SearchField
            t={t}
            searchValue={searchValue}
            onSearchChange={(e) => setSearchValue(e.target.value)}
            placeholder={t('appointments.search_placeholder')}
            sx={appointmentsViewSearchFieldSx}
          />

          <Stack direction="row" gap={1} alignItems="center">
            <FilterBtn onClick={() => openModal('filters', filters)} />

            <SortBtn label={t('appointments.sort_by')} value={sortBy} onChange={handleSortByChange}>
              <MenuItem value="">{t('appointments.sort.none')}</MenuItem>
              <MenuItem value="start_time">{t('appointments.sort.start_time')}</MenuItem>
              <MenuItem value="end_time">{t('appointments.sort.end_time')}</MenuItem>
              <MenuItem value="created_at">{t('appointments.sort.created_at')}</MenuItem>
            </SortBtn>

            {sortBy && (
              <SortBtn
                label={t('appointments.direction')}
                value={sortDir}
                onChange={handleSortDirChange}
              >
                <MenuItem value="asc">{t('appointments.ascending')}</MenuItem>
                <MenuItem value="desc">{t('appointments.descending')}</MenuItem>
              </SortBtn>
            )}
          </Stack>
        </Stack>
      )}

      {view === 'list' && (
        <AppointmentsListView
          onEditClicked={(appointment) => openModal('edit', appointment)}
          onViewDetailsClicked={(appointment) => openModal('details', appointment)}
          onCancelClicked={(appointment) => openConfirm('cancel', appointment)}
          handleChangeStatus={handleChangeStatus}
          sortDir={sortDir}
          sortBy={sortBy}
          filters={filters}
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
        />
      )}

      {view === 'calendar' && (
        <AppointmentsCalendarView
          filters={filters}
          onEditClicked={(appointment) => openModal('edit', appointment)}
          onViewDetailsClicked={(appointment) => openModal('details', appointment)}
          onCancelClicked={(appointment) => openConfirm('cancel', appointment)}
        />
      )}

      <AppointmentPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={updateFilters}
        handleClearFilters={handleClearFilters}
        onEditClicked={(appointment) => openModal('edit', appointment)}
        isAppointmentPage
      />

      <AppointmentsConfirmDialogs
        confirm={confirm}
        closeConfirm={closeConfirm}
        loading={loading}
        onCancel={handleCancelAppointment}
      />
    </Container>
  );
}