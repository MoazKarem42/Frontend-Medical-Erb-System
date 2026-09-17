import { useState, useEffect } from 'react';
import { useSnackbar } from 'notistack';

import { useTranslate } from 'src/locales';
import { queryClient } from 'src/utils/react-query';
import ReminderApiEndpoints from 'src/services/reminder/api';

// ----------------------------------------------------------------------

export function useReminderWhatsAppDialog({ open, handleClose, data }) {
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
    typeof data?.patient === 'object' && data?.patient !== null
      ? data.patient.name
      : data?.patient || 'Patient';

  const handleSendWhatsApp = async () => {
    if (!data?._id && !data?.id) return;
    const reminderId = data._id || data.id;

    try {
      setLoading(true);
      const payload = phone.trim() ? { phone: phone.trim() } : {};
      const res = await ReminderApiEndpoints.sendReminderWhatsApp(reminderId, payload);

      enqueueSnackbar(t('reminders.toast.whatsapp_sent') || 'WhatsApp reminder sent successfully');

      const redirectUrl = res?.whatsappUrl || res?.data?.whatsappUrl || res?.url || res?.data?.url;
      if (redirectUrl) {
        window.open(redirectUrl, '_blank');
      }

      queryClient.invalidateQueries({ queryKey: ['all-reminders'] });
      queryClient.invalidateQueries({ queryKey: ['due-reminders'] });

      handleClose();
    } catch (err) {
      const errorMsg = err?.response?.data?.message || err?.message || t('common.toast_err');
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return {
    phone,
    setPhone,
    loading,
    patientName,
    handleSendWhatsApp,
  };
}
