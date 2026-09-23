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

import MedicalRecordsPopups from './medical-records-popup';
import MedicalRecordsGridView from './view/medical-records-grid-view';
import MedicalRecordsListView from './view/medical-records-list-view';
import { useMedicalRecordsView } from './hooks/use-medical-records-view';
import MedicalRecordConfirmDialogs from './medical-record-confirm-dialog';

// ----------------------------------------------------------------------

export default function MedicalRecordsView({ recordData = null }) {
  const { t } = useTranslate();
  const settings = useSettingsContext();
  const { haveAccess } = usePermission('medicalRecords');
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
    deleteRecordHandler,
    restoreRecordHandler,
    deleteAttachmentHandler,
  } = useMedicalRecordsView(recordData);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader
        title={t('medical_records.title') || 'Medical Records'}
        rightSection={
          <>
            <ViewToggle view={view} setView={setView} />

            {haveAccess('create') && (
              <Button variant="contained" onClick={() => openModal('create')}>
                <Iconify icon="line-md:plus" width={13} />
                {t('medical_records.new_record') || 'New Medical Record'}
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
          placeholder={t('medical_records.search_placeholder') || 'Search medical records...'}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />

        <Stack direction="row" gap={1} alignItems="center">
          <FilterBtn onClick={() => openModal('filter', filters)} />
        </Stack>
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <MedicalRecordsListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(record) => openModal('edit', record)}
          onViewDetails={(record) => openModal('details', record)}
          onDelete={(record) => openConfirm('delete', record)}
          onRestore={(record) => openConfirm('restore', record)}
        />
      ) : (
        <MedicalRecordsGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(record) => openModal('edit', record)}
          onViewDetails={(record) => openModal('details', record)}
          onDelete={(record) => openConfirm('delete', record)}
          onRestore={(record) => openConfirm('restore', record)}
        />
      )}

      {/* Modals */}
      <MedicalRecordsPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={updateFilters}
        handleClearFilters={handleClearFilters}
        onDeleteAttachmentConfirm={(payload) => openConfirm('delete_attachment', payload)}
      />

      {/* Confirm Dialogs */}
      <MedicalRecordConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteRecordHandler}
        onRestore={restoreRecordHandler}
        onDeleteAttachment={deleteAttachmentHandler}
      />
    </Container>
  );
}

MedicalRecordsView.propTypes = {
  recordData: PropTypes.object,
};
