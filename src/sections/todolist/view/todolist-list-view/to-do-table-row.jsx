// Import from External Libraries
import dayjs from 'dayjs';
import PropTypes from 'prop-types';

// Import from MUI
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

// Import from Components
import LoaderOverlay from 'src/components/shared/LoaderOverlay';
import Status from 'src/components/status/Status';
import { getTodoListPriority, getTodoListStatus } from '../../../../utils';

// Import from Local Files
import PriorityDropdownActions from '../../priority-dropdown-actions';
import StatusDropdownActions from '../../status-dropdown-actions';
import ToDoDropdownActions from '../../to-do-list-dropdown-actions';
import { useToDoListTableRow } from '../../hooks/use-todo-list-row';
import { useTranslate } from '@/locales';

export default function ToDoListTableRow({
  onDeleteClicked,
  row,
  selected,
  onEditClicked,
  handleChangePriority,
  onViewDetailsClicked,
  handleChangeStatus,
}) {
  const { title, status, priority, due_date, assigned_to_data, start_date } = row;

  const {
    loading,
    priorityPopover,
    statusPopover,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useToDoListTableRow();

  const { t } = useTranslate();
  const TODO_LIST_STATUS_OPTIONS = getTodoListStatus(t);
  const TODO_LIST_PRIORITY_OPTIONS = getTodoListPriority(t);

  return (
    <>
      {loading && <LoaderOverlay />}

      <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
        <TableCell>
          <Typography onClick={() => onViewDetailsClicked(row)} variant="body2">
            {title}
          </Typography>
        </TableCell>

        <TableCell>
          <Stack sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <Avatar sx={{ mr: 1, width: 40, height: 40 }}>
              {assigned_to_data?.username[0]?.toUpperCase()}
            </Avatar>

            <Typography>{assigned_to_data?.username}</Typography>
          </Stack>
        </TableCell>

        <TableCell>
          <Status
            status={priority}
            isDropdown={true}
            onClick={priorityPopover.onOpen}
            statusLabel={
              TODO_LIST_PRIORITY_OPTIONS.find((option) => option.value === priority)?.label
            }
          />
        </TableCell>

        <TableCell>
          <Typography
            sx={{
              color: 'text.primary',
              textDecoration: 'none',
              textTransform: 'capitalize',
            }}
            variant="body2"
          >
            {dayjs(start_date).format('DD/MM/YYYY ')}
          </Typography>
        </TableCell>

        <TableCell>
          <Typography
            sx={{
              color: 'text.primary',
              textDecoration: 'none',
              textTransform: 'capitalize',
            }}
            variant="body2"
          >
            {dayjs(due_date).format('DD/MM/YYYY ')}
          </Typography>
        </TableCell>

        <TableCell>
          <Status
            status={row?.status}
            isDropdown={true}
            onClick={statusPopover.onOpen}
            statusLabel={TODO_LIST_STATUS_OPTIONS.find((option) => option.value === status)?.label}
          />
        </TableCell>

        <TableCell align="right">
          <ToDoDropdownActions
            {...{
              row,
              onDeleteClicked,
              onEditClicked,
              onViewDetailsClicked,
              handleChangeStatus,
              anchorEl,
              mousePos,
              handleIconClick,
              handleClose,
            }}
          />
        </TableCell>

        <PriorityDropdownActions
          popover={priorityPopover}
          {...{
            row,
            handleChangePriority,
          }}
        />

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

ToDoListTableRow.propTypes = {
  onEditRow: PropTypes.func,
  onSelectRow: PropTypes.func,
  row: PropTypes.object,
  selected: PropTypes.bool,
  onViewRow: PropTypes.func,
  bannedUser: PropTypes.bool,
};
