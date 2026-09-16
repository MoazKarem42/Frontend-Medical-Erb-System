import PropTypes from 'prop-types';

import LoadingButton from '@mui/lab/LoadingButton';

import { useTranslate } from 'src/locales';

import { ConfirmDialog } from 'src/components/custom-dialog';

// ----------------------------------------------------------------------

export default function ReminderConfirmDialog({ open, handleClose, onConfirm, loading }) {
  const { t } = useTranslate();

  return (
    <ConfirmDialog
      open={open}
      onClose={handleClose}
      title={t('reminders.cancel_dialog.title') || 'Cancel Reminder'}
      content={
        t('reminders.cancel_dialog.content') ||
        'Are you sure you want to cancel this reminder? You can reactivate or view it under the Cancelled column anytime.'
      }
      action={
        <LoadingButton
          variant="contained"
          color="error"
          loading={loading}
          onClick={onConfirm}
        >
          {t('reminders.actions.confirm_cancel') || 'Yes, Cancel Reminder'}
        </LoadingButton>
      }
    />
  );
}

ReminderConfirmDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};
