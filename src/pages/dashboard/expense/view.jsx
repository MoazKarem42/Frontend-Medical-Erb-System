import i18next from 'i18next';
import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { useTranslate } from 'src/locales';
import { useGetExpenseById } from 'src/services/expense/queries';

import { LoadingScreen } from 'src/components/loading-screen';

import ExpensesView from 'src/sections/expense/expenses-view';

// ----------------------------------------------------------------------

export default function ExpenseViewPage() {
  const { t } = useTranslate();
  const params = useParams();

  const { id } = params;

  const { isLoading, data: expenseData } = useGetExpenseById(i18next.language, id, true);

  return (
    <>
      <Helmet>
        <title>{t('pages.expense_details_title')}</title>
      </Helmet>
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <ExpensesView expenseData={expenseData?.data || expenseData} />
      )}
    </>
  );
}
