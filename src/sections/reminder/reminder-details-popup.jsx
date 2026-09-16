import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { fDateTime } from 'src/utils/format-time';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

import { getTypeColor } from './styles';

// ----------------------------------------------------------------------

export default function ReminderDetailsPopup({ open, handleClose, data, onWhatsApp, onEdit }) {
  const { t } = useTranslate();

  if (!data) return null;

  const patientName =
    typeof data.patient === 'object' && data.patient !== null ? data.patient.name : data.patient || '-';
  const patientPhone =
    typeof data.patient === 'object' && data.patient !== null ? data.patient.phone : '-';

  const doctorName =
    typeof data.doctor === 'object' && data.doctor !== null ? data.doctor.name : data.doctor || '-';

  const branchName =
    typeof data.branch === 'object' && data.branch !== null ? data.branch.name : data.branch || '-';

  const appointmentDetails =
    typeof data.appointment === 'object' && data.appointment !== null
      ? `${data.appointment.date ? fDateTime(data.appointment.date) : ''} (${data.appointment.type || 'Appointment'})`
      : null;

  let statusColor = 'warning';
  if (data.status === 'sent') {
    statusColor = 'success';
  } else if (data.status === 'cancelled') {
    statusColor = 'error';
  }

  return (
    <PopupModal
      open={open}
      handleClose={handleClose}
      title={t('reminders.details_title') || 'Reminder Details'}
      width="medium"
    >
      <Stack spacing={2.5}>
        {/* Top Badges */}
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip
              label={t(`reminders.types.${data.type}`) || data.type}
              color={getTypeColor(data.type)}
              variant="soft"
              sx={{ fontWeight: 700 }}
            />
            <Chip
              label={t(`reminders.status.${data.status}`) || data.status}
              color={statusColor}
              variant="filled"
              sx={{ fontWeight: 700 }}
            />
          </Stack>

          <Typography variant="caption" color="text.secondary">
            {t('common.created_at') || 'Created'}: {fDateTime(data.createdAt)}
          </Typography>
        </Stack>

        <Divider />

        {/* Info Grid */}
        <Stack spacing={2}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" color="text.secondary">
                {t('reminders.form.patient') || 'Patient'}
              </Typography>
              <Typography variant="subtitle2" fontWeight={700}>
                {patientName}
              </Typography>
              <Typography variant="caption" color="text.disabled">
                {patientPhone}
              </Typography>
            </Box>

            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" color="text.secondary">
                {t('reminders.form.doctor') || 'Doctor'}
              </Typography>
              <Typography variant="subtitle2" fontWeight={700}>
                {doctorName ? `Dr. ${doctorName}` : '-'}
              </Typography>
            </Box>
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" color="text.secondary">
                {t('reminders.form.branch') || 'Branch'}
              </Typography>
              <Typography variant="subtitle2" fontWeight={700}>
                {branchName}
              </Typography>
            </Box>

            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" color="text.secondary">
                {t('reminders.form.reminder_date') || 'Reminder Due Date'}
              </Typography>
              <Typography variant="subtitle2" fontWeight={700} color="primary.main">
                {fDateTime(data.reminderDate)}
              </Typography>
            </Box>
          </Stack>

          {appointmentDetails && (
            <Box>
              <Typography variant="caption" color="text.secondary">
                {t('reminders.form.appointment') || 'Linked Appointment'}
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                {appointmentDetails}
              </Typography>
            </Box>
          )}

          {data.sentAt && (
            <Box>
              <Typography variant="caption" color="text.secondary">
                {t('reminders.sent_at') || 'Sent At'}
              </Typography>
              <Typography variant="body2" color="success.main" fontWeight={600}>
                {fDateTime(data.sentAt)}
              </Typography>
            </Box>
          )}

          {data.message && (
            <Box sx={{ bgcolor: 'background.neutral', p: 2, borderRadius: 1.5 }}>
              <Typography variant="caption" color="text.secondary" display="block" mb={0.5}>
                {t('reminders.form.message') || 'Message'}
              </Typography>
              <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                &ldquo;{data.message}&rdquo;
              </Typography>
            </Box>
          )}
        </Stack>

        <Divider />

        {/* Footer Actions */}
        <Stack direction="row" spacing={1.5} justifyContent="flex-end">
          <Button
            variant="contained"
            color="success"
            startIcon={<Iconify icon="logos:whatsapp-icon" />}
            onClick={() => {
              handleClose();
              onWhatsApp(data);
            }}
          >
            {t('reminders.actions.send_whatsapp') || 'Send WhatsApp'}
          </Button>

          <Button
            variant="outlined"
            startIcon={<Iconify icon="solar:pen-bold" />}
            onClick={() => {
              handleClose();
              onEdit(data);
            }}
          >
            {t('common.edit') || 'Edit'}
          </Button>

          <Button variant="outlined" color="inherit" onClick={handleClose}>
            {t('common.close') || 'Close'}
          </Button>
        </Stack>
      </Stack>
    </PopupModal>
  );
}

ReminderDetailsPopup.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  data: PropTypes.object,
  onWhatsApp: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
};
