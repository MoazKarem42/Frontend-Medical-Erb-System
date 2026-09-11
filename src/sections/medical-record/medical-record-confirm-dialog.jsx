import PropTypes from 'prop-types';

import LoadingButton from '@mui/lab/LoadingButton';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';

export default function MedicalRecordConfirmDialogs({
  confirm,
  closeConfirm,
  loading,
  onDelete,
  onRestore,
  onDeleteAttachment,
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
          title={t('medical_records.confirm.delete_title')}
          content={t('medical_records.confirm.delete_message')}
          icon={<Iconify icon="solar:trash-bin-trash-bold-duotone" width={28} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDelete}
            >
              {t('medical_records.confirm.yes_delete')}
            </LoadingButton>
          }
        />
      );

    case 'restore':
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('medical_records.confirm.restore_title')}
          content={t('medical_records.confirm.restore_message')}
          icon={<Iconify icon="solar:restart-bold-duotone" width={28} color="info.main" />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="info"
              fullWidth
              onClick={onRestore}
            >
              {t('medical_records.confirm.yes_restore')}
            </LoadingButton>
          }
        />
      );

    case 'delete_attachment':
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('medical_records.confirm.delete_attachment_title')}
          content={t('medical_records.confirm.delete_attachment_message')}
          icon={<Iconify icon="solar:trash-bin-trash-bold-duotone" width={28} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDeleteAttachment}
            >
              {t('medical_records.confirm.yes_delete_attachment')}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}

MedicalRecordConfirmDialogs.propTypes = {
  confirm: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.any,
  }).isRequired,
  closeConfirm: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  onDelete: PropTypes.func.isRequired,
  onRestore: PropTypes.func,
  onDeleteAttachment: PropTypes.func,
};
