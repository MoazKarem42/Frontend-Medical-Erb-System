import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

import PrescriptionsView from 'src/sections/prescription/prescriptions-view';

// ----------------------------------------------------------------------

export default function PrescriptionListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.prescription_list_title')}</title>
      </Helmet>

      <PrescriptionsView />
    </>
  );
}
