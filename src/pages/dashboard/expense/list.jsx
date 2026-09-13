import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

import ExpensesView from 'src/sections/expense/expenses-view';

// ----------------------------------------------------------------------

export default function ExpenseListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.expense_list_title')}</title>
      </Helmet>

      <ExpensesView />
    </>
  );
}
