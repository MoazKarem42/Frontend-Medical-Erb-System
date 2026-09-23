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

import PrescriptionsPopups from './prescriptions-popup';
import PrescriptionsGridView from './view/prescriptions-grid-view';
import PrescriptionsListView from './view/prescriptions-list-view';
import { usePrescriptionsView } from './hooks/use-prescriptions-view';
import PrescriptionConfirmDialogs from './prescription-confirm-dialog';

// ----------------------------------------------------------------------

export default function PrescriptionsView({ prescriptionData = null }) {
  const { t } = useTranslate();
  const settings = useSettingsContext();
  const { haveAccess } = usePermission('prescriptions');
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
    deletePrescriptionHandler,
  } = usePrescriptionsView(prescriptionData);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader
        title={t('prescriptions.title')}
        rightSection={
          <>
            <ViewToggle view={view} setView={setView} />

            {haveAccess('create') && (
              <Button variant="contained" onClick={() => openModal('create')}>
                <Iconify icon="line-md:plus" width={13} />
                {t('prescriptions.new_prescription')}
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
          placeholder={t('prescriptions.search_placeholder')}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />

        <Stack direction="row" gap={1} alignItems="center">
          <FilterBtn onClick={() => openModal('filter', filters)} />
        </Stack>
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <PrescriptionsListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(prescription) => openModal('edit', prescription)}
          onViewDetails={(prescription) => openModal('details', prescription)}
          onDelete={(prescription) => openConfirm('delete', prescription)}
          onWhatsApp={(prescription) => openModal('whatsapp', prescription)}
        />
      ) : (
        <PrescriptionsGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(prescription) => openModal('edit', prescription)}
          onViewDetails={(prescription) => openModal('details', prescription)}
          onDelete={(prescription) => openConfirm('delete', prescription)}
          onWhatsApp={(prescription) => openModal('whatsapp', prescription)}
        />
      )}

      {/* Modals */}
      <PrescriptionsPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={updateFilters}
        handleClearFilters={handleClearFilters}
        onWhatsApp={(prescription) => openModal('whatsapp', prescription)}
      />

      {/* Confirm Dialogs */}
      <PrescriptionConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deletePrescriptionHandler}
      />
    </Container>
  );
}

PrescriptionsView.propTypes = {
  prescriptionData: PropTypes.object,
};
