import { useParams } from 'react-router';
import { useRouter } from '@/routes/hooks';
import LoadingButton from '@mui/lab/LoadingButton';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';
import Iconify from 'src/components/iconify';
import { useTranslate } from '@/locales';

export default function ToDoConfirmDialogs({ confirm, closeConfirm, loading, onDelete }) {
  const router = useRouter();
  const { id } = useParams();
  const { t } = useTranslate();

  if (!confirm.type) return null;

  const closeHandler = () => {
    closeConfirm();
  };

  const handleDelete = async () => {
    if (onDelete) {
      await onDelete();
      closeConfirm();
      if (id) router.back();
    }
  };

  switch (confirm.type) {
    case 'delete':
      return (
        <ConfirmDialog
          open
          onClose={closeHandler}
          title={t('todo_list.confirm.delete_title')}
          content={t('todo_list.confirm.delete_message')}
          icon={<Iconify icon="iconamoon:trash-light" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={handleDelete}
            >
              {t('todo_list.confirm.yes_delete')}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}
