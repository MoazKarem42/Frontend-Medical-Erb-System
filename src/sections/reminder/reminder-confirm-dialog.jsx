import PropTypes from 'prop-types';
import LoadingButton from '@mui/lab/LoadingButton';

import { useTranslate } from 'src/locales';
import Iconify from 'src/components/iconify';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';

// ----------------------------------------------------------------------

export default function ReminderConfirmDialog({
  confirm,
  closeConfirm,
  loading = false,
  onCancelReminder,
  // Backward compatibility props
  open,
  handleClose,
  onConfirm,
}) {
  const { t } = useTranslate();

  // Support legacy props if passed directly
  const isOpen = confirm ? Boolean(confirm.type) : Boolean(open);
  const handleDialogClose = closeConfirm || handleClose;
  const handleAction = onCancelReminder || onConfirm;

  if (!isOpen) return null;

  const type = confirm?.type || 'cancel';

  switch (type) {
    case 'cancel':
    case 'delete':
      return (
        <ConfirmDialog
          open={isOpen}
          onClose={handleDialogClose}
          title={t('reminders.cancel_dialog.title') || 'Cancel Reminder'}
          content={
            t('reminders.cancel_dialog.content') ||
            'Are you sure you want to cancel this reminder? You can reactivate or view it under the Cancelled column anytime.'
          }
          icon={<Iconify icon="iconamoon:trash-light" width={24} />}
          action={
            <LoadingButton
              variant="contained"
              color="error"
              loading={loading}
              onClick={handleAction}
            >
              {t('reminders.actions.confirm_cancel') || 'Yes, Cancel Reminder'}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}

ReminderConfirmDialog.propTypes = {
  confirm: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.any,
  }),
  closeConfirm: PropTypes.func,
  loading: PropTypes.bool,
  onCancelReminder: PropTypes.func,
  open: PropTypes.bool,
  handleClose: PropTypes.func,
  onConfirm: PropTypes.func,
};
