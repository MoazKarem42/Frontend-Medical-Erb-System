// Import from MUI
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';

// Import from Components
import CustomPopover, { usePopover } from 'src/components/custom-popover';
import Iconify from 'src/components/iconify';

// Import from Hooks
import { usePermission } from '@/hooks/use-permission';

// Import from Constants
import { permissions } from '@/constants/permissions';

// Import from Shared Styles
import { mainCardStyle } from 'src/shared';

// Import from Local Files
import StatusDropdownActions from './status-dropdown-actions';
import { useTranslate } from '@/locales';

// ----------------------------------------------------------------------

const TodoListDropdownActions = ({
  row,
  onEditClicked,
  handleChangeStatus,
  onViewDetailsClicked,
  onDeleteClicked,
  anchorEl,
  mousePos,
  handleIconClick,
  handleClose,
}) => {
  const open = Boolean(anchorEl) || Boolean(mousePos);
  const statusPopover = usePopover();
  const { haveAccess } = usePermission();
  const { t } = useTranslate();

  const canEditTask = haveAccess(permissions.tasks.change);
  const canDeleteTask = haveAccess(permissions.tasks.delete);
  const canViewTask =
    haveAccess(permissions.tasks.viewOwn) ||
    haveAccess(permissions.tasks.viewOrg) ||
    haveAccess(permissions.tasks.viewGroup);

  return (
    <>
      <IconButton
        color={open ? 'primary' : 'default'}
        onClick={handleIconClick}
        sx={{
          ...mainCardStyle,
          height: 22,
          width: 22,
          padding: '4px',
        }}
      >
        <Iconify icon="eva:more-vertical-fill" />
      </IconButton>
      <CustomPopover
        open={open}
        onClose={handleClose}
        anchorEl={anchorEl}
        anchorReference={mousePos ? 'anchorPosition' : 'anchorEl'}
        anchorPosition={mousePos ? { top: mousePos.mouseY, left: mousePos.mouseX } : undefined}
        arrow="right-top"
        PaperProps={{
          sx: { minWidth: 140 },
        }}
      >
        {canViewTask && (
          <MenuItem
            onClick={() => {
              onViewDetailsClicked(row);
              handleClose();
            }}
          >
            {t('todo_list.actions.view_details')}
          </MenuItem>
        )}

        {canEditTask && (
          <MenuItem
            onClick={() => {
              handleClose();
              onEditClicked(row);
            }}
          >
            {t('todo_list.actions.edit')}
          </MenuItem>
        )}
        {canDeleteTask && (
          <MenuItem
            onClick={() => {
              handleClose();
              onDeleteClicked(row);
            }}
          >
            {t('todo_list.actions.delete')}
          </MenuItem>
        )}

        <StatusDropdownActions
          popover={statusPopover}
          {...{
            row,
            handleChangeStatus,
          }}
        />
      </CustomPopover>
    </>
  );
};

export default TodoListDropdownActions;
