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

import InvoicesPopups from './invoices-popup';
import InvoicesGridView from './view/invoices-grid-view';
import InvoicesListView from './view/invoices-list-view';
import { useInvoicesView } from './hooks/use-invoices-view';
import InvoiceConfirmDialogs from './invoice-confirm-dialog';

// ----------------------------------------------------------------------

export default function InvoicesView({ invoiceData = null }) {
  const { t } = useTranslate();
  const settings = useSettingsContext();
  const { haveAccess } = usePermission('invoices');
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
    deleteInvoiceHandler,
  } = useInvoicesView(invoiceData);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader
        title={t('invoices.title') || 'Invoices'}
        rightSection={
          <>
            <ViewToggle view={view} setView={setView} />

            {haveAccess('create') && (
              <Button variant="contained" onClick={() => openModal('create')}>
                <Iconify icon="line-md:plus" width={13} />
                {t('invoices.new_invoice') || 'New Invoice'}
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
          placeholder={t('invoices.search_placeholder') || 'Search invoice number...'}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />

        <Stack direction="row" gap={1} alignItems="center">
          <FilterBtn onClick={() => openModal('filter', filters)} />
        </Stack>
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <InvoicesListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(invoice) => openModal('edit', invoice)}
          onViewDetails={(invoice) => openModal('details', invoice)}
          onDelete={(invoice) => openConfirm('delete', invoice)}
        />
      ) : (
        <InvoicesGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(invoice) => openModal('edit', invoice)}
          onViewDetails={(invoice) => openModal('details', invoice)}
          onDelete={(invoice) => openConfirm('delete', invoice)}
        />
      )}

      {/* Modals */}
      <InvoicesPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={updateFilters}
        handleClearFilters={handleClearFilters}
      />

      {/* Confirm Dialogs */}
      <InvoiceConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteInvoiceHandler}
      />
    </Container>
  );
}

InvoicesView.propTypes = {
  invoiceData: PropTypes.object,
};
