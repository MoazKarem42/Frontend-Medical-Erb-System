import LoadingButton from '@mui/lab/LoadingButton';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

export default function ClinicConfirmDialogs({
  confirm,
  closeConfirm,
  loading,
  onDelete,
  onDeactivate,
  onReactivate,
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
          title={t('clinics.confirm.delete_title')}
          content={t('clinics.confirm.delete_message')}
          icon={<Iconify icon="iconamoon:trash-light" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDelete}
            >
              {t('clinics.confirm.yes_delete')}
            </LoadingButton>
          }
        />
      );

    case 'deactivate':
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('clinics.confirm.deactivate_title')}
          content={t('clinics.confirm.deactivate_message')}
          icon={<Iconify icon="solar:close-circle-linear" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDeactivate}
            >
              {t('clinics.confirm.yes_deactivate')}
            </LoadingButton>
          }
        />
      );

    case 'reactivate':
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('clinics.confirm.reactivate_title')}
          content={t('clinics.confirm.reactivate_message')}
          icon={<Iconify icon="solar:check-circle-linear" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="primary"
              fullWidth
              onClick={onReactivate}
            >
              {t('clinics.confirm.yes_reactivate')}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}
