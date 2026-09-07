import { Box, Stack, Typography } from '@mui/material';
import dayjs from 'dayjs';
import { appointmentCardStyles } from './styles';

const AppointmentDetailsCard = ({ appointment }) => {
  const {
    assignee,
    assistant_assignee,
    start_time,
    end_time,
    branch,
    scheduled_by,
    visit_type,
    status,
  } = appointment;

  return (
    <Stack gap={0.6} sx={appointmentCardStyles}>
      <Stack direction="row" justifyContent="space-between" spacing={2}>
        <Box>
          <Typography fontWeight={600}>{assignee?.name}</Typography>
          <Typography color="text.secondary" variant="caption">
            {assistant_assignee?.name ?? '~'}
          </Typography>
        </Box>
      </Stack>
      <Typography color="text.secondary" variant="caption" component="div">
        {dayjs(start_time).format('hh:mm A')} to {dayjs(end_time).format('hh:mm A')}
      </Typography>

      <Typography color="text.secondary" variant="caption" component="div">
        {branch?.address ?? '~'}
      </Typography>
      <Typography color="text.secondary" variant="caption" component="div">
        {scheduled_by?.username ?? '~'} -- {visit_type}
      </Typography>

      <Typography color="text.secondary" variant="caption" component="div">
        {status ?? '~'}
      </Typography>
    </Stack>
  );
};

export default AppointmentDetailsCard;
