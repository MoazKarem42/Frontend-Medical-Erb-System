import PropTypes from 'prop-types';

import LoadingButton from '@mui/lab/LoadingButton';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';

export default function PrescriptionConfirmDialogs({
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
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('prescriptions.confirm.delete_title')}
          content={t('prescriptions.confirm.delete_message')}
          icon={<Iconify icon="solar:trash-bin-trash-bold-duotone" width={28} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDelete}
            >
              {t('prescriptions.confirm.yes_delete')}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}

PrescriptionConfirmDialogs.propTypes = {
  confirm: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.object,
  }).isRequired,
  closeConfirm: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  onDelete: PropTypes.func.isRequired,
};
