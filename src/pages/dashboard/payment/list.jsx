import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

import PaymentsView from 'src/sections/payment/payments-view';

// ----------------------------------------------------------------------

export default function PaymentListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.payment_list_title')}</title>
      </Helmet>

      <PaymentsView />
    </>
  );
}
