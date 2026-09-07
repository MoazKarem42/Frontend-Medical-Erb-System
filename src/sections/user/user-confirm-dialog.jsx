//import from components
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';
import LoadingButton from '@mui/lab/LoadingButton';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

export default function UsersConfirmDialogs({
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
          title={t('users.confirm.delete_title')}
          content={t('users.confirm.delete_message')}
          icon={<Iconify icon="iconamoon:trash-light" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDelete}
            >
              {t('users.confirm.yes_delete')}
            </LoadingButton>
          }
        />
      );

    case 'deactivate':
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('users.confirm.deactivate_title')}
          content={t('users.confirm.deactivate_message')}
          icon={<Iconify icon="mynaui:user-x" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDeactivate}
            >
              {t('users.confirm.yes_deactivate')}
            </LoadingButton>
          }
        />
      );

    case 'reactivate':
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('users.confirm.reactivate_title')}
          content={t('users.confirm.reactivate_message')}
          icon={<Iconify icon="mynaui:user-check" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="primary"
              fullWidth
              onClick={onReactivate}
            >
              {t('users.confirm.yes_reactivate')}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}
