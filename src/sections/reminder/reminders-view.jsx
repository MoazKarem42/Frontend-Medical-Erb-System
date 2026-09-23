import PropTypes from 'prop-types';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

import Iconify from 'src/components/iconify';
import { usePermission } from 'src/hooks/use-permission';
import FilterBtn from 'src/components/shared/filter-btn';
import PageHeader from 'src/components/shared/page-header';
import SearchField from 'src/components/shared/search-field';
import { useSettingsContext } from 'src/components/settings';
import { LoadingScreen } from 'src/components/loading-screen';

import RemindersPopups from './reminders-popup';
import ReminderConfirmDialog from './reminder-confirm-dialog';
import { useRemindersView } from './hooks/use-reminders-view';
import RemindersKanbanView from './view/reminders-kanban-view/reminders-kanban-view';

// ----------------------------------------------------------------------

export default function RemindersView({ defaultDueOnly = false }) {
  const settings = useSettingsContext();
  const { haveAccess } = usePermission('reminders');

  const {
    t,
    reminders,
    isLoading,
    dueOnly,
    setDueOnly,
    searchValue,
    setSearchValue,
    filters,
    modal,
    confirm,
    loading,
    branchOptions,
    doctorOptions,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    changeStatusHandler,
    cancelReminderHandler,
    updateFilters,
    handleClearFilters,
  } = useRemindersView({ defaultDueOnly });

  const hasActiveFilters = Boolean(
    filters.type ||
      filters.status ||
      filters.branch ||
      filters.doctor ||
      filters.startDate ||
      filters.endDate
  );

  return (
    <Container maxWidth={settings.themeStretch ? false : 'xl'}>
      {/* 1. Page Header */}
      <PageHeader
        title={t('reminders.title') || 'Reminders & Follow-ups'}
        rightSection={
          <Stack direction="row" spacing={1.5} alignItems="center">
            {haveAccess('create') && (
              <Button
                variant="contained"
                color="primary"
                startIcon={<Iconify icon="line-md:plus" width={14} />}
                onClick={() => openModal('create')}
                sx={{ px: 2.5 }}
              >
                {t('reminders.new_reminder') || 'Add Reminder'}
              </Button>
            )}
          </Stack>
        }
      />

      {/* 2. Top Tabs: All vs Due */}
      <Card sx={{ p: 1, my: 3 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'stretch', sm: 'center' }}
          justifyContent="space-between"
          spacing={2}
        >
          <Tabs
            value={dueOnly ? 1 : 0}
            onChange={(e, val) => setDueOnly(val === 1)}
            sx={{
              minHeight: 44,
              '& .MuiTab-root': {
                minHeight: 44,
                fontWeight: 600,
                fontSize: 14,
                textTransform: 'none',
              },
            }}
          >
            <Tab
              icon={<Iconify icon="solar:bill-list-bold-duotone" width={18} />}
              iconPosition="start"
              label={t('reminders.tabs.all') || 'All Reminders'}
            />
            <Tab
              icon={<Iconify icon="solar:bell-bing-bold-duotone" width={18} />}
              iconPosition="start"
              label={t('reminders.tabs.due') || 'Due Today / Overdue'}
            />
          </Tabs>

          {/* Search and Filters */}
          <Stack direction="row" spacing={1.5} alignItems="center">
            <SearchField
              searchValue={searchValue}
              onSearchChange={(e) => setSearchValue(e.target.value)}
              placeholder={t('reminders.search_placeholder') || 'Search patient or message...'}
              sx={{ width: { xs: '100%', sm: 260 } }}
            />

            {/* <FilterBtn
              onClick={() => openModal('filter')}
              sx={{
                bgcolor: hasActiveFilters ? 'primary.lighter' : 'inherit',
                color: hasActiveFilters ? 'primary.main' : 'inherit',
              }}
            /> */}
          </Stack>
        </Stack>
      </Card>

    
      {isLoading ? (
        <LoadingScreen sx={{ py: 10 }} />
      ) : (
        <RemindersKanbanView
          reminders={reminders}
          onEdit={(item) => openModal('edit', item)}
          onViewDetails={(item) => openModal('details', item)}
          onDelete={(item) => openConfirm('cancel', item)}
          onWhatsApp={(item) => openModal('whatsapp', item)}
          onChangeStatus={changeStatusHandler}
        />
      )}

      <RemindersPopups
        modal={modal}
        closeModal={closeModal}
        filters={filters}
        onApplyFilters={updateFilters}
        onResetFilters={handleClearFilters}
        branchOptions={branchOptions}
        doctorOptions={doctorOptions}
        onWhatsApp={(item) => openModal('whatsapp', item)}
        onEdit={(item) => openModal('edit', item)}
      />

      <ReminderConfirmDialog
        confirm={confirm}
        closeConfirm={closeConfirm}
        loading={loading}
        onCancelReminder={cancelReminderHandler}
      />
    </Container>
  );
}

RemindersView.propTypes = {
  defaultDueOnly: PropTypes.bool,
};
