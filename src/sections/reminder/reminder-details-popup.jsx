import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';

import { fDateTime } from 'src/utils/format-time';
import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

import { getTypeColor } from './styles';
import { useReminderDetails } from './hooks/use-reminder-details';

// ----------------------------------------------------------------------

export default function ReminderDetailsPopup({ open, handleClose, data, onWhatsApp, onEdit }) {
  const { t } = useTranslate();
  const theme = useTheme();

  const {
    patientName,
    patientPhone,
    doctorName,
    branchName,
    appointmentDetails,
    statusColor,
    handleWhatsApp,
    handleEdit,
  } = useReminderDetails({
    data,
    handleClose,
    onWhatsApp,
    onEdit,
  });

  if (!data) return null;

  const typeColorKey = getTypeColor(data.type); // e.g., 'primary', 'warning', etc.

  return (
    <PopupModal
      open={open}
      handleClose={handleClose}
      title={t('reminders.details_title') || 'Reminder Details'}
      width="large"
    >
      <Stack spacing={2.5}>
        {/* Top Badges */}
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip
              label={t(`reminders.types.${data.type}`) || data.type}
              color={typeColorKey}
              variant="soft"
              sx={{
                fontWeight: 700,
                color: `${typeColorKey}.main`,
                bgcolor: `${typeColorKey}.light`,
              }}
            />
            <Chip
              label={t(`reminders.status.${data.status}`) || data.status}
              color={statusColor}
              variant="soft"
              sx={{
                fontWeight: 700,
                color: `${statusColor}.main`,
                bgcolor: `${statusColor}.light`,
              }}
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
            onClick={handleWhatsApp}
          >
            {t('reminders.actions.send_whatsapp') || 'Send WhatsApp'}
          </Button>

          <Button
            variant="outlined"
            onClick={handleEdit}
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
