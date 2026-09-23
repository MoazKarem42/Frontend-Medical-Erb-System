import { IconButton, MenuItem } from '@mui/material';
import CustomPopover from 'src/components/custom-popover';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';
import { mainCardStyle } from 'src/shared';
import { usePermission } from 'src/hooks/use-permission';

const ClinicDropdownActions = ({
  row,
  anchorEl,
  mousePos,
  handleIconClick,
  handleClose,
  onViewDetails,
  onDeactivate,
  onReactivate,
  onEdit,
  onDelete,
}) => {
  const { t } = useTranslate();
  const { haveAccess } = usePermission('clinics');
  const { isActive } = row;

  const canViewDetails = haveAccess('viewDetails');
  const canEdit = haveAccess('edit');
  const canDelete = haveAccess('delete');

  const hasAnyAction = canViewDetails || canEdit || canDelete;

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
            {t('clinics.actions.view_details')}
          </MenuItem>
        )}

        {canEdit && !isActive && (
          <MenuItem
            onClick={() => {
              handleClose();
              onReactivate(row);
            }}
            sx={{ color: 'system.cyan' }}
          >
            {t('clinics.actions.activate')}
          </MenuItem>
        )}

        {canEdit && isActive && (
          <MenuItem
            onClick={() => {
              handleClose();
              onDeactivate(row);
            }}
          >
            {t('clinics.actions.deactivate')}
          </MenuItem>
        )}

        {canEdit && (
          <MenuItem
            onClick={() => {
              handleClose();
              onEdit(row);
            }}
          >
            {t('clinics.actions.edit')}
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
            {t('clinics.actions.delete')}
          </MenuItem>
        )}
      </CustomPopover>
    </>
  );
};

export default ClinicDropdownActions;
