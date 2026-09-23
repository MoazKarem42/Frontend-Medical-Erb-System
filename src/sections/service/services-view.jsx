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

import ServicesPopups from './services-popup';
import ServicesGridView from './view/services-grid-view';
import ServicesListView from './view/services-list-view';
import { useServicesView } from './hooks/use-services-view';
import ServiceConfirmDialogs from './service-confirm-dialog';

// ----------------------------------------------------------------------

export default function ServicesView({ serviceData = null }) {
  const { t } = useTranslate();
  const settings = useSettingsContext();
  const { haveAccess } = usePermission('services');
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
    deleteServiceHandler,
  } = useServicesView(serviceData);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader
        title={t('services.title') || 'Services'}
        rightSection={
          <>
            <ViewToggle view={view} setView={setView} />

            {haveAccess('create') && (
              <Button variant="contained" onClick={() => openModal('create')}>
                <Iconify icon="line-md:plus" width={13} />
                {t('services.new_service') || 'New Service'}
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
          placeholder={t('services.search_placeholder') || 'Search service name...'}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />

        <Stack direction="row" gap={1} alignItems="center">
          <FilterBtn onClick={() => openModal('filter', filters)} />
        </Stack>
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <ServicesListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(service) => openModal('edit', service)}
          onViewDetails={(service) => openModal('details', service)}
          onDelete={(service) => openConfirm('delete', service)}
        />
      ) : (
        <ServicesGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(service) => openModal('edit', service)}
          onViewDetails={(service) => openModal('details', service)}
          onDelete={(service) => openConfirm('delete', service)}
        />
      )}

      {/* Modals */}
      <ServicesPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={updateFilters}
        handleClearFilters={handleClearFilters}
      />

      {/* Confirm Dialogs */}
      <ServiceConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteServiceHandler}
      />
    </Container>
  );
}

ServicesView.propTypes = {
  serviceData: PropTypes.object,
};
