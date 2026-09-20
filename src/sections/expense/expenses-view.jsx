import { useMemo } from 'react';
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

import ExpensesPopups from './expenses-popup';
import ExpensesGridView from './view/expenses-grid-view';
import ExpensesListView from './view/expenses-list-view';
import ExpenseSummaryCards from './expense-summary-cards';
import { useExpensesView } from './hooks/use-expenses-view';
import ExpenseConfirmDialogs from './expense-confirm-dialog';

// ----------------------------------------------------------------------

export default function ExpensesView({ expenseData = null }) {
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
    deleteExpenseHandler,
  } = useExpensesView(expenseData);

  const cleanedSummaryFilters = useMemo(() => {
    const cleaned = {};
    if (filters) {
      Object.keys(filters).forEach((key) => {
        const val = filters[key];
        if (val !== '' && val !== null && val !== undefined) {
          cleaned[key] = val;
        }
      });
    }
    if (debouncedSearchValue) {
      cleaned.search = debouncedSearchValue;
    }
    return cleaned;
  }, [filters, debouncedSearchValue]);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader
        title={t('expenses.title') || 'Expenses'}
        rightSection={
          <>
            <ViewToggle view={view} setView={setView} />

            {canCreate && (
              <Button variant="contained" onClick={() => openModal('create')}>
                <Iconify icon="line-md:plus" width={13} />
                {t('expenses.new_expense') || 'New Expense'}
              </Button>
            )}
          </>
        }
      />

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'system.greyLight' }} />

      {/* Summary Cards */}
      <ExpenseSummaryCards filters={cleanedSummaryFilters} />

      {/* Search & Filter Bar */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <SearchField
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          placeholder={t('expenses.search_placeholder') || 'Search expenses by title or description...'}
          sx={{ width: { xs: '100%', sm: 380 } }}
        />

        <Stack direction="row" gap={1} alignItems="center">
          <FilterBtn onClick={() => openModal('filter', filters)} />
        </Stack>
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <ExpensesListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(expense) => openModal('edit', expense)}
          onViewDetails={(expense) => openModal('details', expense)}
          onDelete={(expense) => openConfirm('delete', expense)}
        />
      ) : (
        <ExpensesGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(expense) => openModal('edit', expense)}
          onViewDetails={(expense) => openModal('details', expense)}
          onDelete={(expense) => openConfirm('delete', expense)}
        />
      )}

      {/* Modals */}
      <ExpensesPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={updateFilters}
        handleClearFilters={handleClearFilters}
      />

      {/* Confirm Dialogs */}
      <ExpenseConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteExpenseHandler}
      />
    </Container>
  );
}

ExpensesView.propTypes = {
  expenseData: PropTypes.object,
};
