import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

import RemindersView from 'src/sections/reminder/reminders-view';

// ----------------------------------------------------------------------

export default function ReminderDuePage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('reminders.tabs.due') || 'Due Reminders'} | Clinic ERP</title>
      </Helmet>

      <RemindersView defaultDueOnly />
    </>
  );
}
