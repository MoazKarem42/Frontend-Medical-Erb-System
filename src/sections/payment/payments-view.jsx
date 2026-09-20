import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

import { useTranslate } from 'src/locales';
import { useAuthContext } from 'src/auth/hooks';

import Iconify from 'src/components/iconify';
import ViewToggle from 'src/components/view-toggle';
import FilterBtn from 'src/components/shared/filter-btn';
import PageHeader from 'src/components/shared/page-header';
import SearchField from 'src/components/shared/search-field';
import { useSettingsContext } from 'src/components/settings';

import PaymentsPopups from './payments-popup';
import PaymentsGridView from './view/payments-grid-view';
import PaymentsListView from './view/payments-list-view';
import { usePaymentsView } from './hooks/use-payments-view';
import PaymentConfirmDialogs from './payment-confirm-dialog';

export default function PaymentsView({ paymentData = null }) {
  const { t } = useTranslate();
  const { user } = useAuthContext();
  const settings = useSettingsContext();

  const userRole = user?.data?.role ? String(user?.data?.role).toLowerCase() : '';
  const canCreate = !userRole || ['admin', 'receptionist', 'accountant'].includes(userRole);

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
    deletePaymentHandler,
  } = usePaymentsView(paymentData);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader
        title={t('payments.title') || 'Payments'}
        rightSection={
          <>
            <ViewToggle view={view} setView={setView} />

            {canCreate && (
              <Button variant="contained" onClick={() => openModal('create')}>
                <Iconify icon="line-md:plus" width={13} />
                {t('payments.new_payment') || 'New Payment'}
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
          placeholder={t('payments.search_placeholder') || 'Search payment or patient...'}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />

        <Stack direction="row" gap={1} alignItems="center">
          <FilterBtn onClick={() => openModal('filter', filters)} />
        </Stack>
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <PaymentsListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(payment) => openModal('edit', payment)}
          onViewDetails={(payment) => openModal('details', payment)}
          onDelete={(payment) => openConfirm('delete', payment)}
        />
      ) : (
        <PaymentsGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(payment) => openModal('edit', payment)}
          onViewDetails={(payment) => openModal('details', payment)}
          onDelete={(payment) => openConfirm('delete', payment)}
        />
      )}

      {/* Modals */}
      <PaymentsPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={updateFilters}
        handleClearFilters={handleClearFilters}
      />

      {/* Confirm Dialogs */}
      <PaymentConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deletePaymentHandler}
      />
    </Container>
  );
}

PaymentsView.propTypes = {
  paymentData: PropTypes.object,
};
