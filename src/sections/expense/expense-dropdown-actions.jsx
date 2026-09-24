import PropTypes from 'prop-types';

import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';

import { useTranslate } from 'src/locales';
import { mainCardStyle } from 'src/shared';

import { usePermission } from '@/hooks/use-permission';

import Iconify from 'src/components/iconify';
import CustomPopover from 'src/components/custom-popover';

// ----------------------------------------------------------------------

const ExpenseDropdownActions = ({
  row,
  anchorEl,
  mousePos,
  handleIconClick,
  handleClose,
  onViewDetails,
  onEdit,
  onDelete,
}) => {
  const { t } = useTranslate();
  const { haveAccess } = usePermission('expenses');

  const canView = haveAccess('viewDetails');
  const canEdit = haveAccess('edit');
  const canDelete = haveAccess('delete');

  if (!canView && !canEdit && !canDelete) {
    return null;
  }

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
          sx: { minWidth: 160 },
        }}
      >
        {canView && (
          <MenuItem
            onClick={() => {
              handleClose();
              onViewDetails(row);
            }}
          >
            {t('expenses.actions.view_details') || 'View Details'}
          </MenuItem>
        )}

        {canEdit && (
          <MenuItem
            onClick={() => {
              handleClose();
              onEdit(row);
            }}
          >
            {t('expenses.actions.edit') || 'Edit'}
          </MenuItem>
        )}

        {canDelete && (
          <>
            <Divider sx={{ borderStyle: 'dashed' }} />
            <MenuItem
              onClick={() => {
                handleClose();
                onDelete(row);
              }}
              sx={{ color: 'error.main' }}
            >
              {t('expenses.actions.delete') || 'Delete'}
            </MenuItem>
          </>
        )}
      </CustomPopover>
    </>
  );
};

ExpenseDropdownActions.propTypes = {
  anchorEl: PropTypes.any,
  handleClose: PropTypes.func.isRequired,
  handleIconClick: PropTypes.func.isRequired,
  mousePos: PropTypes.shape({
    mouseX: PropTypes.number,
    mouseY: PropTypes.number,
  }),
  onDelete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  row: PropTypes.object.isRequired,
};

export default ExpenseDropdownActions;
