import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import { useTranslate } from 'src/locales';
import Iconify from 'src/components/iconify';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

import { useReminderWhatsAppDialog } from './hooks/use-whatsapp-dialog';

// ----------------------------------------------------------------------

export default function ReminderWhatsAppDialog({ open, handleClose, data }) {
  const { t } = useTranslate();

  const { phone, setPhone, loading, patientName, handleSendWhatsApp } =
    useReminderWhatsAppDialog({
      open,
      handleClose,
      data,
    });

  return (
    <PopupModal
      open={open}
      handleClose={handleClose}
      title={t('reminders.whatsapp_dialog.title') || 'Send Reminder via WhatsApp'}
      width="small"
    >
      <Stack spacing={2.5}>
        <Typography variant="body2" color="text.secondary">
          {t('reminders.whatsapp_dialog.description') ||
            `Send an automated, professional WhatsApp reminder notification directly to ${patientName}.`}
        </Typography>

        <TextField
          fullWidth
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          label={t('reminders.whatsapp_dialog.phone_label') || 'Recipient Phone Number'}
          placeholder={t('reminders.whatsapp_dialog.phone_placeholder') || 'e.g. 01012345678'}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="logos:whatsapp-icon" width={20} />
              </InputAdornment>
            ),
          }}
        />

        <Stack direction="row" spacing={1.5} justifyContent="flex-end" pt={1}>
          <Button variant="outlined" color="inherit" onClick={handleClose} disabled={loading}>
            {t('common.cancel') || 'Cancel'}
          </Button>

          <LoadingButton
            variant="contained"
            color="success"
            loading={loading}
            onClick={handleSendWhatsApp}
            startIcon={<Iconify icon="logos:whatsapp-icon" />}
          >
            {t('reminders.whatsapp_dialog.send_button') || 'Send via WhatsApp'}
          </LoadingButton>
        </Stack>
      </Stack>
    </PopupModal>
  );
}

ReminderWhatsAppDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  data: PropTypes.object,
};
