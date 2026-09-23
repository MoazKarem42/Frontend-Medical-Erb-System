import { IconButton, MenuItem } from '@mui/material';
import CustomPopover from 'src/components/custom-popover';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';
import { mainCardStyle } from 'src/shared';
import { usePermission } from 'src/hooks/use-permission';

const UseDropdownActions = ({
  row,
  anchorEl,
  mousePos,
  handleIconClick,
  handleClose,
  onViewDetails,
  onDeactivate,
  onReactivate,
  onEdit,
  onPassword,
  onDelete,
}) => {
  const { t } = useTranslate();
  const { haveAccess } = usePermission('users');
  const { isActive } = row;

  const canViewDetails = haveAccess('viewDetails');
  const canEdit = haveAccess('edit');
  const canDelete = haveAccess('delete');
  const canDeactivate = haveAccess('deactivate');
  const canReactivate = haveAccess('reactivate');
  const canChangePassword = haveAccess('changePassword');

  const hasAnyAction =
    canViewDetails || canEdit || canDelete || canDeactivate || canReactivate || canChangePassword;

  if (!hasAnyAction) return null;

  const open = Boolean(anchorEl) || Boolean(mousePos);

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
        {canViewDetails && (
          <MenuItem
            onClick={() => {
              handleClose();
              onViewDetails(row);
            }}
          >
            {t('users.actions.view_details')}
          </MenuItem>
        )}

        {canReactivate && !isActive && (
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

        {canDeactivate && isActive && (
          <MenuItem
            onClick={() => {
              handleClose();
              onDeactivate(row);
            }}
          >
            {t('users.actions.deactivate')}
          </MenuItem>
        )}

        {canEdit && (
          <MenuItem
            onClick={() => {
              handleClose();
              onEdit(row);
            }}
          >
            {t('users.actions.edit')}
          </MenuItem>
        )}

        {canDelete && (
          <MenuItem
            onClick={() => {
              handleClose();
              onDelete(row);
            }}
            sx={{ color: 'error.main' }}
          >
            {t('users.actions.delete')}
          </MenuItem>
        )}

        {canChangePassword && (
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
