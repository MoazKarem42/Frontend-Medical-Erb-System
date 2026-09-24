import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

import { mainCardStyle } from 'src/shared';

import Iconify from 'src/components/iconify';

import TypesDropdown from '../../types-dropdown';
import StatusDropdownAction from '../../status-dropdown-action';
import useAppointmentCard from '../../hooks/use-appointment-card';
import AppointmentDropdownActions from '../../appointment-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

const AppointmentCard = ({ row, onEdit, onViewDetails, onDelete }) => {
  const { haveAccess } = usePermission('appointments');
  const canViewDetails = haveAccess('viewDetails');

  const {
    formattedDate,
    timeRange,
    duration,
    patientName,
    patientPhone,
    patientPhoto,
    doctorName,
    doctorSpecialty,
    branchName,
    room,
    fee,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useAppointmentCard({ row });

  return (
    <Box
      onContextMenu={handleContextMenu}
      sx={{
        ...mainCardStyle,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
      p={2}
    >
      <Box>
        {/* Header Section */}
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
          <Stack
            onClick={canViewDetails ? () => onViewDetails(row) : undefined}
            direction="row"
            spacing={1.5}
            sx={{ flex: 1, cursor: canViewDetails ? 'pointer' : 'default', minWidth: 0, alignItems: 'center' }}
          >
            <Avatar
              src={typeof patientPhoto === 'string' ? patientPhoto : undefined}
              alt={patientName}
              sx={{
                width: 44,
                height: 44,
                borderRadius: 1,
                bgcolor: 'primary.lighter',
                color: 'primary.main',
                flexShrink: 0,
              }}
            >
              <Iconify icon="solar:user-bold" width={24} />
            </Avatar>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }} noWrap>
                {patientName}
              </Typography>
              <Typography variant="body2" fontSize={13} color="textSecondary" noWrap>
                {patientPhone} {branchName !== '-' && `• ${branchName}`}
              </Typography>
            </Box>
          </Stack>

          <Box sx={{ flexShrink: 0 }}>
            <AppointmentDropdownActions
              data-action="dropdown"
              {...{
                row,
                onEdit,
                onViewDetails,
                onDelete,
                anchorEl,
                mousePos,
                handleIconClick,
                handleClose,
              }}
            />
          </Box>
        </Stack>

        {/* Body Details Section */}
        <Stack spacing={1} mt={2}>
          {/* Date & Time */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="solar:calendar-date-bold"
              width={16}
              color="info.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" fontWeight={500} noWrap>
              {formattedDate} • {timeRange} ({duration}m)
            </Typography>
          </Stack>

          {/* Doctor */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="solar:stethoscope-bold"
              width={16}
              color="primary.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" color="textSecondary" noWrap>
              {doctorName} {doctorSpecialty && `(${doctorSpecialty})`}
            </Typography>
          </Stack>

          {/* Room if present */}
          {room && (
            <Stack direction="row" alignItems="center" spacing={0.75}>
              <Iconify
                icon="solar:door-bold"
                width={16}
                color="text.secondary"
                sx={{ flexShrink: 0 }}
              />
              <Typography variant="body2" color="textSecondary" noWrap>
                Room: {room}
              </Typography>
            </Stack>
          )}

          {/* Fee */}
          {fee !== '-' && (
            <Stack direction="row" alignItems="center" spacing={0.75}>
              <Iconify
                icon="solar:wallet-money-bold"
                width={16}
                color="success.main"
                sx={{ flexShrink: 0 }}
              />
              <Typography variant="body2" color="textSecondary" noWrap>
                {fee} EGP
              </Typography>
            </Stack>
          )}
        </Stack>
      </Box>

      {/* Footer Interactive Dropdown Badges */}
      <Stack direction="row" spacing={1} flexWrap="wrap" mt={2} alignItems="center">
        <StatusDropdownAction row={row} />
        <TypesDropdown row={row} />
      </Stack>
    </Box>
  );
};

AppointmentCard.propTypes = {
  row: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default AppointmentCard;
