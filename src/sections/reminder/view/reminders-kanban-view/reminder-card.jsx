import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { fDateTime } from 'src/utils/format-time';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';

import { getTypeColor, reminderCardStyle } from '../../styles';
import ReminderDropdownActions from '../../reminder-dropdown-actions';

// ----------------------------------------------------------------------

export default function ReminderCard({
  reminder,
  isDragging,
  provided,
  onEdit,
  onViewDetails,
  onDelete,
  onWhatsApp,
  onChangeStatus,
}) {
  const { t } = useTranslate();
  const theme = useTheme();

  const patientName =
    typeof reminder.patient === 'object' && reminder.patient !== null
      ? reminder.patient.name
      : reminder.patient || '-';

  const doctorName =
    typeof reminder.doctor === 'object' && reminder.doctor !== null
      ? reminder.doctor.name
      : reminder.doctor || null;

  const branchName =
    typeof reminder.branch === 'object' && reminder.branch !== null
      ? reminder.branch.name
      : reminder.branch || null;

  const isDueOrOverdue =
    reminder.status === 'pending' &&
    new Date(reminder.reminderDate).getTime() <= new Date().setHours(23, 59, 59, 999);

  return (
    <Card
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
      sx={reminderCardStyle(theme, isDragging, reminder.status)}
    >
      <Stack spacing={1.5}>
        {/* Top Header: Patient & Actions */}
        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
          <Stack direction="row" alignItems="center" spacing={1.25} sx={{ minWidth: 0, flex: 1 }}>
            <Avatar
              sx={{
                width: 34,
                height: 34,
                fontSize: 14,
                fontWeight: 700,
                bgcolor: 'primary.light',
                color: 'primary.main',
              }}
            >
              {patientName.charAt(0).toUpperCase()}
            </Avatar>

            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography
                variant="subtitle2"
                noWrap
                sx={{
                  fontWeight: 700,
                  cursor: 'pointer',
                  '&:hover': { color: 'primary.main' },
                }}
                onClick={() => onViewDetails(reminder)}
              >
                {patientName}
              </Typography>

              {branchName && (
                <Typography variant="caption" color="text.secondary" noWrap display="block">
                  {branchName}
                </Typography>
              )}
            </Box>
          </Stack>

          <ReminderDropdownActions
            row={reminder}
            onEdit={onEdit}
            onViewDetails={onViewDetails}
            onDelete={onDelete}
            onWhatsApp={onWhatsApp}
            onChangeStatus={onChangeStatus}
          />
        </Stack>

        {/* Badges: Type & Overdue indicator */}
        <Stack direction="row" spacing={0.75} alignItems="center" flexWrap="wrap">
          <Chip
            size="small"
            label={t(`reminders.types.${reminder.type}`) || reminder.type}
            color={getTypeColor(reminder.type)}
            variant="soft"
            sx={{
              height: 22,
              fontSize: 11,
              fontWeight: 700,
              textTransform: 'capitalize',
              color: `${getTypeColor(reminder.type)}.main`,
              bgcolor: `${getTypeColor(reminder.type)}.light`,
            }}
          />

          {isDueOrOverdue && (
            <Chip
              size="small"
              label={t('reminders.badges.due') || 'Due Today'}
              color="error"
              variant="soft"
              sx={{
                height: 20,
                fontSize: 10,
                fontWeight: 700,
                color: 'error.main',
                bgcolor: 'error.light',
              }}
            />
          )}

          {reminder.status === 'sent' && reminder.sentAt && (
            <Chip
              size="small"
              label={t('reminders.badges.sent') || 'Sent'}
              color="success"
              variant="soft"
              icon={<Iconify icon="solar:check-read-bold" width={14} />}
              sx={{
                height: 20,
                fontSize: 10,
                fontWeight: 600,
                color: 'success.main',
                bgcolor: 'success.light',
              }}
            />
          )}
        </Stack>

        {/* Message preview if exists */}
        {reminder.message && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              fontSize: 12.5,
              lineHeight: 1.5,
              bgcolor: 'background.neutral',
              p: 1,
              borderRadius: 1,
              fontStyle: 'italic',
            }}
          >
            &ldquo;{reminder.message}&rdquo;
          </Typography>
        )}

        {/* Doctor & Date footer */}
        <Stack direction="row" alignItems="center" justifyContent="space-between" pt={0.5}>
          <Stack direction="row" alignItems="center" spacing={0.5} sx={{ color: 'text.secondary' }}>
            <Iconify icon="solar:calendar-bold-duotone" width={14} />
            <Typography variant="caption" fontWeight={600}>
              {fDateTime(reminder.reminderDate)}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={0.5} alignItems="center">
            {doctorName && (
              <Tooltip title={`Doctor: Dr. ${doctorName}`}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    color: 'text.disabled',
                    '&:hover': { color: 'text.primary' },
                  }}
                >
                  <Iconify icon="solar:stethoscope-bold" width={16} />
                </Box>
              </Tooltip>
            )}

            <Tooltip title={t('reminders.actions.send_whatsapp') || 'Send WhatsApp'}>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onWhatsApp(reminder);
                }}
                sx={{
                  color: 'success.main',
                  bgcolor: 'success.light',
                  p: 0.5,
                  '&:hover': { bgcolor: 'success.light' },
                }}
              >
                <Iconify icon="logos:whatsapp-icon" width={16} />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>
      </Stack>
    </Card>
  );
}

ReminderCard.propTypes = {
  reminder: PropTypes.object.isRequired,
  isDragging: PropTypes.bool,
  provided: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onWhatsApp: PropTypes.func.isRequired,
  onChangeStatus: PropTypes.func.isRequired,
};