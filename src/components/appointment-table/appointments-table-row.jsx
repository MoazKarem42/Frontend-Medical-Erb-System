import { usePopover } from '@/components/custom-popover';
import Status from '@/components/status/Status';
import { useLocales, useTranslate } from '@/locales';
import AppointmentsDropdownActions from '@/sections/appointments/appointments-dropdown-actions';
import StatusDropdownActions from '@/sections/appointments/status-dropdown-actions';
import { getAppointmentStatus } from '@/utils';
import { formatDateTime, formatDateTimeToText } from '@/utils/dates';
import { Avatar, Box, Typography } from '@mui/material';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import PropTypes from 'prop-types';
import { useState } from 'react';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';

// ----------------------------------------------------------------------

export default function AppointmentTableRow({
  onDeleteClicked,
  row,
  selected,
  onEditClicked,
  onViewDetailsClicked,
  onCancelClicked,
  handleChangeStatus,
  setAppointmentDetailsModal,
}) {
  const {t} = useTranslate()
  const APPOINTMENTS_STATUSES_OPTIONS = getAppointmentStatus(t)
  const [loading, setLoading] = useState(false);
  const { start_time, branch, assignee, appointment_mode, lead, status } = row;

  const statusPopover = usePopover();
  const [anchorEl, setAnchorEl] = useState(null);
  const [mousePos, setMousePos] = useState(null);

  const handleContextMenu = (e) => {
    e.preventDefault();
    setMousePos({
      mouseX: e.clientX,
      mouseY: e.clientY,
    });
    setAnchorEl(null);
  };

  const handleIconClick = (e) => {
    setAnchorEl(e.currentTarget);
    setMousePos(null);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setMousePos(null);
  };
  return (
    <>
      {loading && <LoaderOverlay />}

      <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
        <TableCell
          sx={{ cursor: 'pointer' }}
          onClick={() => setAppointmentDetailsModal({ open: true, data: row })}
        >

          <Typography variant="body2">{start_time && formatDateTimeToText(start_time)}</Typography>
        </TableCell>

        <TableCell>
          <Typography variant="body2">{branch?.name || '~'  }</Typography>
        </TableCell>

        <TableCell>
          <Box display="flex" alignItems="center" justifyContent="start" gap={1}>
            <Avatar alt="Lead Name" sx={{ width: 40, height: 40, textTransform: 'capitalize' }}>
              {assignee?.name[0]}
            </Avatar>
            <Typography variant="body2">{assignee?.name || '~'}</Typography>
          </Box>
        </TableCell>

        <TableCell>
          <Typography variant="body2">{appointment_mode || '~'}</Typography>
        </TableCell>

        <TableCell>
          <Box display="flex" alignItems="center" justifyContent="start" gap={1}>
            <Avatar alt="Lead Name" sx={{ width: 40, height: 40, textTransform: 'capitalize' }}>
              {lead?.lead_first_name[0] || '~'}
            </Avatar>
            <Typography variant="body2">{lead?.lead_first_name || '~'}</Typography>
          </Box>
        </TableCell>

        <TableCell
          sx={{
            cursor: 'pointer',
          }}
        >
          <Status
            status={status}
            isDropdown={true}
            onClick={statusPopover.onOpen}
            statusLabel={
              APPOINTMENTS_STATUSES_OPTIONS.find((option) => option.value === status)?.label
            }
          />
        </TableCell>

        <TableCell align="right">
          <AppointmentsDropdownActions
            {...{
              row,
              onDeleteClicked,
              onEditClicked,
              onViewDetailsClicked,
              onCancelClicked,
              anchorEl,
              mousePos,
              handleIconClick,
              handleClose,
            }}
          />
        </TableCell>

        <StatusDropdownActions
          popover={statusPopover}
          {...{
            row,
            handleChangeStatus,
          }}
        />
      </TableRow>
    </>
  );
}

AppointmentTableRow.propTypes = {
  onEditRow: PropTypes.func,
  onSelectRow: PropTypes.func,
  row: PropTypes.object,
  selected: PropTypes.bool,
  onViewRow: PropTypes.func,
  bannedUser: PropTypes.bool,
};
