import i18next from 'i18next';
import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { useTranslate } from 'src/locales';
import { useGetPaymentById } from 'src/services/payment/queries';

import { LoadingScreen } from 'src/components/loading-screen';

import PaymentsView from 'src/sections/payment/payments-view';

// ----------------------------------------------------------------------

export default function PaymentViewPage() {
  const { t } = useTranslate();
  const params = useParams();

  const { id } = params;

  const { isLoading, data: paymentData } = useGetPaymentById(i18next.language, id, true);

  return (
    <>
      <Helmet>
        <title>{t('pages.payment_details_title')}</title>
      </Helmet>
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <PaymentsView paymentData={paymentData?.data || paymentData} />
      )}
    </>
  );
}
