import dayjs from 'dayjs';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import Status from 'src/components/status/Status';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

export default function AppointmentDetailsInfoPopup({ handleClose, open, data = {} }) {
  const { t } = useTranslate();
  const {
    patient,
    doctor,
    branch,
    room,
    date,
    startTime,
    endTime,
    duration,
    type,
    status,
    fee,
    reason,
    notes,
    createdBy,
    createdAt,
    updatedAt,
  } = data;

  const patientName =
    typeof patient === 'object' && patient !== null ? patient.name : patient || '-';
  const patientPhone =
    typeof patient === 'object' && patient !== null ? patient.phone : '';
  const patientPhoto =
    typeof patient === 'object' && patient !== null ? patient.photo : null;

  const doctorName =
    typeof doctor === 'object' && doctor !== null ? doctor.name : doctor || '-';
  const doctorSpecialty =
    typeof doctor === 'object' && doctor !== null ? doctor.specialty : '';

  const branchName =
    typeof branch === 'object' && branch !== null ? branch.name : branch || '-';
  const createdByName =
    typeof createdBy === 'object' && createdBy !== null ? createdBy.name : createdBy || '-';

  const formattedDate = date && dayjs(date).isValid() ? dayjs(date).format('DD MMMM YYYY') : date || '-';
  const timeRange = startTime ? `${startTime}${endTime ? ` - ${endTime}` : ''}` : '-';

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  };

  return (
    <PopupModal
      width="large"
      title={t('appointments.details.title') || 'Appointment Details'}
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={2.5}>
        {/* Header Section */}
        <Stack spacing={2} direction="row" alignItems="center">
          <Avatar
            src={typeof patientPhoto === 'string' ? patientPhoto : undefined}
            alt={patientName}
            sx={{
              width: 56,
              height: 56,
              borderRadius: 2,
              bgcolor: 'primary.lighter',
              color: 'primary.main',
            }}
          >
            <Iconify icon="solar:user-bold" width={28} />
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography variant="h6">{patientName}</Typography>
              {status && (
                <Status
                  status={status}
                  statusLabel={t(`appointments.status.${status}`) || status}
                />
              )}
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {patientPhone} {branchName !== '-' && `• ${branchName}`}
            </Typography>
          </Box>
        </Stack>

        <Divider />

        {/* Detailed Information List */}
        <Stack spacing={1.5}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('appointments.details.doctor') || 'Doctor'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {doctorName} {doctorSpecialty && `(${doctorSpecialty})`}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('appointments.details.branch') || 'Branch'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {branchName} {room && `• Room: ${room}`}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('appointments.details.date') || 'Date'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formattedDate}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('appointments.details.time') || 'Time'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {timeRange}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('appointments.details.duration') || 'Duration'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {duration || 30} mins
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" color="text.secondary">
              {t('appointments.details.type') || 'Type'}:
            </Typography>
            <Status
              status={type}
              statusLabel={t(`appointments.type.${type}`) || type || '-'}
            />
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('appointments.details.fee') || 'Fee'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {fee !== undefined && fee !== null ? `${fee} EGP` : '-'}
            </Typography>
          </Stack>

          {reason && (
            <Stack spacing={0.5}>
              <Typography variant="body2" color="text.secondary">
                {t('appointments.details.reason') || 'Reason'}:
              </Typography>
              <Typography variant="body2" sx={{ bgcolor: 'background.neutral', p: 1.5, borderRadius: 1 }}>
                {reason}
              </Typography>
            </Stack>
          )}

          {notes && (
            <Stack spacing={0.5}>
              <Typography variant="body2" color="text.secondary">
                {t('appointments.details.notes') || 'Notes'}:
              </Typography>
              <Typography variant="body2" sx={{ bgcolor: 'background.neutral', p: 1.5, borderRadius: 1 }}>
                {notes}
              </Typography>
            </Stack>
          )}

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('appointments.details.created_by') || 'Booked By'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {createdByName}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('appointments.details.created_at') || 'Created At'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(createdAt)}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between" mb={3}>
            <Typography variant="body2" color="text.secondary">
              {t('appointments.details.updated_at') || 'Updated At'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(updatedAt)}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </PopupModal>
  );
}

AppointmentDetailsInfoPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
