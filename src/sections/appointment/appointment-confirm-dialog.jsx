import PropTypes from 'prop-types';

import LoadingButton from '@mui/lab/LoadingButton';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';

export default function AppointmentConfirmDialogs({
  confirm,
  closeConfirm,
  loading,
  onDelete,
}) {
  const { t } = useTranslate();

  if (!confirm.type) return null;

  const commonProps = {
    open: true,
    onClose: closeConfirm,
  };

  switch (confirm.type) {
    case 'delete':
    case 'cancel':
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('appointments.confirm.cancel_title')}
          content={t('appointments.confirm.cancel_message')}
          icon={<Iconify icon="solar:calendar-cross-bold-duotone" width={28} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDelete}
            >
              {t('appointments.confirm.yes_cancel')}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}

AppointmentConfirmDialogs.propTypes = {
  confirm: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.object,
  }).isRequired,
  closeConfirm: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  onDelete: PropTypes.func.isRequired,
};
