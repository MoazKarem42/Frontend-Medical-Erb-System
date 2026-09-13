import i18next from 'i18next';
import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { useTranslate } from 'src/locales';
import { useGetInvoiceById } from 'src/services/invoice/queries';

import { LoadingScreen } from 'src/components/loading-screen';

import InvoicesView from 'src/sections/invoice/invoices-view';

// ----------------------------------------------------------------------

export default function InvoiceViewPage() {
  const { t } = useTranslate();
  const params = useParams();

  const { id } = params;

  const { isLoading, data: invoiceData } = useGetInvoiceById(i18next.language, id, true);

  return (
    <>
      <Helmet>
        <title>{t('pages.invoice_details_title')}</title>
      </Helmet>
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <InvoicesView invoiceData={invoiceData?.data || invoiceData} />
      )}
    </>
  );
}
