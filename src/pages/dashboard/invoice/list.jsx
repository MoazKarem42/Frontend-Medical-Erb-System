import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

import InvoicesView from 'src/sections/invoice/invoices-view';

// ----------------------------------------------------------------------

export default function InvoiceListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.invoice_list_title')}</title>
      </Helmet>

      <InvoicesView />
    </>
  );
}
