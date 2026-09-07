import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';
import LoadingButton from '@mui/lab/LoadingButton';
import Iconify from 'src/components/iconify';
import { useTranslate } from '@/locales';

export default function AppointmentsConfirmDialogs({ confirm, closeConfirm, loading, onCancel }) {
  if (!confirm.type) return null;
  const { t } = useTranslate();
  const p = 'appointments.confirm';
  switch (confirm.type) {
    case 'cancel':
      return (
        <ConfirmDialog
          open
          onClose={closeConfirm}
          title={t(`${p}.cancel_title`)}
          content={t(`${p}.cancel_message`)}
          icon={<Iconify icon="iconamoon:trash-light" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onCancel}
            >
              {t(`${p}.yes_cancel`)}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}
