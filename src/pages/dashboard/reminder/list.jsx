import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

import RemindersView from 'src/sections/reminder/reminders-view';

// ----------------------------------------------------------------------

export default function ReminderListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('reminders.title') || 'Reminders & Follow-ups'} | Clinic ERP</title>
      </Helmet>

      <RemindersView defaultDueOnly={false} />
    </>
  );
}
