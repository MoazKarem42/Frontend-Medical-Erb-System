import LoadingButton from '@mui/lab/LoadingButton';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

export default function BranchConfirmDialogs({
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
          title={t('branches.confirm.delete_title')}
          content={t('branches.confirm.delete_message')}
          icon={<Iconify icon="iconamoon:trash-light" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDelete}
            >
              {t('branches.confirm.yes_delete')}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}
