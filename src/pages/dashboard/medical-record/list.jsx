import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

import MedicalRecordsView from 'src/sections/medical-record/medical-records-view';

// ----------------------------------------------------------------------

export default function MedicalRecordListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.medical_record_list_title')}</title>
      </Helmet>

      <MedicalRecordsView />
    </>
  );
}
