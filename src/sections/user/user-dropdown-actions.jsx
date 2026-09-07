import { permissions } from '@/constants/permissions';
import { usePermission } from '@/hooks/use-permission';
import { IconButton, MenuItem } from '@mui/material';
import CustomPopover from 'src/components/custom-popover';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';
import { mainCardStyle } from 'src/shared';

const UseDropdownActions = ({
  row,
  anchorEl,
  mousePos,
  handleIconClick,
  handleClose,
  onViewDetails,
  onPermissions,
  onDeactivate,
  onReactivate,
  onEdit,
  onPassword,
  onAssignToGroup,
}) => {
  const { t } = useTranslate();
  const { is_active } = row;

  const open = Boolean(anchorEl) || Boolean(mousePos);

  const { haveAccess } = usePermission();
  const havePermissionsAccess = haveAccess(permissions.permissions.editUser);
  const haveToggleActiveAccess = haveAccess(permissions.users.toggleActive);
  const haveEditAccess = haveAccess(permissions.users.edit);
  const haveUpdateUserPasswordAccess = haveAccess(permissions.users.resetPassword);
  const haveGroupsAccess = haveAccess(permissions.groups.view);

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
        <MenuItem
          onClick={() => {
            handleClose();
            onViewDetails(row);
          }}
        >
          {t('users.actions.view_details')}
        </MenuItem>

        {!is_active && haveToggleActiveAccess && (
          <MenuItem
            onClick={() => {
              handleClose();
              onReactivate(row);
            }}
            sx={{ color: 'system.cyan' }}
          >
            {t('users.actions.activate')}
          </MenuItem>
        )}

        {havePermissionsAccess && (
          <MenuItem
            onClick={() => {
              handleClose();
              onPermissions(row);
            }}
          >
            {t('users.actions.assign_permission')}
          </MenuItem>
        )}

        {is_active && haveToggleActiveAccess && (
          <MenuItem
            onClick={() => {
              handleClose();
              onDeactivate(row);
            }}
          >
            {t('users.actions.deactivate')}
          </MenuItem>
        )}

        {haveEditAccess && (
          <MenuItem
            onClick={() => {
              handleClose();
              onEdit(row);
            }}
          >
            {t('users.actions.edit')}
          </MenuItem>
        )}

        {haveEditAccess && haveGroupsAccess && onAssignToGroup && (
          <MenuItem
            onClick={() => {
              handleClose();
              onAssignToGroup(row);
            }}
          >
            {t('users.actions.assign_to_group')}
          </MenuItem>
        )}

        {haveUpdateUserPasswordAccess && (
          <MenuItem
            onClick={() => {
              handleClose();
              onPassword(row);
            }}
          >
            {t('users.actions.change_password')}
          </MenuItem>
        )}
      </CustomPopover>
    </>
  );
};

export default UseDropdownActions;
