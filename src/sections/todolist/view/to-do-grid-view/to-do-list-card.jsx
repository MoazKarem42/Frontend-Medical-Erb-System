// Import from MUI
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Import from Components
import Status from 'src/components/status/Status';

// Import from Local Files
import PriorityDropdownActions from '../../priority-dropdown-actions';
import StatusDropdownActions from '../../status-dropdown-actions';
import TodDoListDropdownActions from '../../to-do-list-dropdown-actions';
import { ToDoCardStyles } from './styles';
import { useToDoListCard } from '../../hooks/use-todo-list-card';

const ToDoListCard = ({
  theme,
  provided,
  snapshot,
  task,
  onEditClicked,
  handleChangeStatus,
  onViewDetailsClicked,
  onDeleteClicked,
  handleChangePriority,
}) => {
  const {
    statusPopover,
    priorityPopover,
    formatDateTime,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useToDoListCard();

  const { status, priority, due_date, assigned_to_data, title } = task;

  return (
    <Box
      onContextMenu={handleContextMenu}
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
      sx={ToDoCardStyles(theme, snapshot.isDragging)}
    >
      <Stack direction="row" justifyContent="space-between" spacing={2}>
        <Stack
          onClick={() => onViewDetailsClicked(task)}
          direction="row"
          spacing={1}
          sx={{ flex: 1, textDecoration: 'none', cursor: 'pointer' }}
          mb={1}
        >
          <Avatar sx={{ width: { xs: 28, md: 35 }, height: { xs: 28, md: 35 } }}>
            {assigned_to_data?.username[0]?.toUpperCase()}
          </Avatar>

          <Box>
            <Typography variant="subtitle1" sx={{ textTransform: 'capitalize' }}>
              {title}
            </Typography>

            <Typography color="text.secondary" variant="body2" sx={{ textTransform: 'capitalize' }}>
              {assigned_to_data?.username}
            </Typography>
          </Box>
        </Stack>

        <TodDoListDropdownActions
          {...{
            row: task,
            onDeleteClicked,
            onEditClicked,
            handleChangeStatus,
            onViewDetailsClicked,
            anchorEl,
            mousePos,
            handleIconClick,
            handleClose,
          }}
        />
      </Stack>

      <Stack direction="row" justifyContent="space-between" alignItems="center" gap={0.5} mb={0.4}>
        <Typography
          sx={{
            textTransform: 'capitalize',
          }}
          variant="body2"
          fontWeight={500}
        >
          <Status status={priority} isDropdown={true} onClick={priorityPopover.onOpen} />
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {formatDateTime(due_date)}
        </Typography>
      </Stack>

      <Stack flexDirection="row">
        <Status status={status} isDropdown={true} onClick={statusPopover.onOpen} sx={{ mt: 2 }} />
      </Stack>

      <StatusDropdownActions
        popover={statusPopover}
        {...{
          row: task,
          handleChangeStatus,
        }}
      />

      <PriorityDropdownActions
        popover={priorityPopover}
        {...{
          row: task,
          handleChangePriority,
        }}
      />
    </Box>
  );
};

export default ToDoListCard;
