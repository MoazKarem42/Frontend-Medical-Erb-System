import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { useState, useEffect } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

import PrescriptionApiEndpoints from 'src/services/prescription/api';

export default function PrescriptionWhatsAppDialog({ open, handleClose, data }) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();

  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open && data) {
      const patientPhone =
        typeof data.patient === 'object' && data.patient !== null ? data.patient.phone : '';
      setPhone(patientPhone || '');
    }
  }, [open, data]);

  const patientName =
    typeof data?.patient === 'object' && data?.patient !== null ? data.patient.name : data?.patient || '';

  const handleSendWhatsApp = async () => {
    if (!data?._id && !data?.id) return;
    const prescriptionId = data._id || data.id;

    try {
      setLoading(true);
      const payload = phone.trim() ? { phone: phone.trim() } : {};
      const res = await PrescriptionApiEndpoints.sendPrescriptionWhatsApp(prescriptionId, payload);

      enqueueSnackbar(t('prescriptions.toast.whatsapp_sent_toast'));

      const redirectUrl = res?.whatsappUrl || res?.data?.whatsappUrl || res?.url || res?.data?.url;
      if (redirectUrl) {
        window.open(redirectUrl, '_blank');
      }

      handleClose();
    } catch (err) {
      const errorMsg = err?.response?.data?.message || err?.message || t('common.toast_err');
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PopupModal
      width="small"
      title={t('prescriptions.whatsapp_dialog.title')}
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={2.5} sx={{ mt: 1 }}>
        <Typography variant="body2" color="text.secondary">
          {t('prescriptions.whatsapp_dialog.description')}
        </Typography>

        {patientName && (
          <Typography variant="subtitle2">
            {t('prescriptions.table.patient')}: <span style={{ fontWeight: 400 }}>{patientName}</span>
          </Typography>
        )}

        <TextField
          fullWidth
          label={t('prescriptions.whatsapp_dialog.phone_label')}
          placeholder={t('prescriptions.whatsapp_dialog.phone_placeholder')}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="logos:whatsapp-icon" width={20} />
              </InputAdornment>
            ),
          }}
        />

        <Stack direction="row" spacing={1.5} justifyContent="flex-end" sx={{ pt: 2 }}>
          <Button variant="outlined" color="inherit" onClick={handleClose} disabled={loading}>
            {t('common.cancel')}
          </Button>
          <LoadingButton
            variant="contained"
            color="success"
            loading={loading}
            onClick={handleSendWhatsApp}
            startIcon={<Iconify icon="solar:plain-bold" />}
          >
            {t('prescriptions.whatsapp_dialog.send_button')}
          </LoadingButton>
        </Stack>
      </Stack>
    </PopupModal>
  );
}

PrescriptionWhatsAppDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  data: PropTypes.object,
};
