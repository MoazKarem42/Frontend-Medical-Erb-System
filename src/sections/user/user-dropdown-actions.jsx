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
  onDeactivate,
  onReactivate,
  onEdit,
  onPassword,
  onDelete,
}) => {
  const { t } = useTranslate();
  const { isActive } = row;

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
        <MenuItem
          onClick={() => {
            handleClose();
            onViewDetails(row);
          }}
        >
          {t('users.actions.view_details')}
        </MenuItem>

        {!isActive && (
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

        {isActive && (
          <MenuItem
            onClick={() => {
              handleClose();
              onDeactivate(row);
            }}
          >
            {t('users.actions.deactivate')}
          </MenuItem>
        )}

        <MenuItem
          onClick={() => {
            handleClose();
            onEdit(row);
          }}
        >
          {t('users.actions.edit')}
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleClose();
            onDelete(row);
          }}
        >
          {t('users.actions.delete')}
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleClose();
            onPassword(row);
          }}
        >
          {t('users.actions.change_password')}
        </MenuItem>
      </CustomPopover>
    </>
  );
};

export default UseDropdownActions;
