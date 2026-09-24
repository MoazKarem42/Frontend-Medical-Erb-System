import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';

import TypesDropdown from '../../types-dropdown';
import useAppointmentTableRow from '../../hooks/use-table-row';
import StatusDropdownAction from '../../status-dropdown-action';
import AppointmentDropdownActions from '../../appointment-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

export default function AppointmentTableRow({ row, selected, onEdit, onViewDetails, onDelete }) {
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
    loading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useAppointmentTableRow({ row });

  return (
    <>
      {loading && <LoaderOverlay />}
      <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
        {/* Date & Time */}
        <TableCell
          sx={{ cursor: canViewDetails ? 'pointer' : 'default' }}
          onClick={canViewDetails ? () => onViewDetails(row) : undefined}
        >
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                borderRadius: 1,
                bgcolor: 'info.lighter',
                color: 'info.main',
              }}
            >
              <Iconify icon="solar:calendar-date-bold" width={20} />
            </Avatar>
            <Stack>
              <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600 }}>
                {formattedDate}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                {timeRange} ({duration}m)
              </Typography>
            </Stack>
          </Stack>
        </TableCell>

        {/* Patient */}
        <TableCell sx={{ cursor: 'pointer' }} onClick={() => onViewDetails(row)}>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Avatar
              src={typeof patientPhoto === 'string' ? patientPhoto : undefined}
              alt={patientName}
              sx={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                bgcolor: 'primary.lighter',
                color: 'primary.main',
              }}
            >
              <Iconify icon="solar:user-bold" width={18} />
            </Avatar>
            <Stack>
              <Typography variant="subtitle2" noWrap>
                {patientName}
              </Typography>
              {patientPhone && (
                <Typography variant="caption" color="text.secondary" noWrap>
                  {patientPhone}
                </Typography>
              )}
            </Stack>
          </Stack>
        </TableCell>

        {/* Doctor */}
        <TableCell>
          <Stack>
            <Typography variant="body2" fontWeight={500} noWrap>
              {doctorName}
            </Typography>
            {doctorSpecialty && (
              <Typography variant="caption" color="text.secondary" noWrap>
                {doctorSpecialty}
              </Typography>
            )}
          </Stack>
        </TableCell>

        {/* Branch & Room */}
        <TableCell>
          <Stack>
            <Typography variant="body2" noWrap>
              {branchName}
            </Typography>
            {room && (
              <Typography variant="caption" color="text.secondary" noWrap>
                Room: {room}
              </Typography>
            )}
          </Stack>
        </TableCell>

        {/* Type Dropdown Action */}
        <TableCell>
          <TypesDropdown row={row} />
        </TableCell>

        {/* Fee */}
        <TableCell>
          <Typography variant="body2">{fee !== '-' ? `${fee} EGP` : '-'}</Typography>
        </TableCell>

        {/* Status Dropdown Action */}
        <TableCell>
          <StatusDropdownAction row={row} />
        </TableCell>

        {/* Actions */}
        <TableCell align="right">
          <AppointmentDropdownActions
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
        </TableCell>
      </TableRow>
    </>
  );
}

AppointmentTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
