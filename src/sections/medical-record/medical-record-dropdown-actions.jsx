import PropTypes from 'prop-types';

import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';

import { useTranslate } from 'src/locales';
import { mainCardStyle } from 'src/shared';

import { usePermission } from '@/hooks/use-permission';

import Iconify from 'src/components/iconify';
import CustomPopover from 'src/components/custom-popover';

const MedicalRecordDropdownActions = ({
  row,
  anchorEl,
  mousePos,
  handleIconClick,
  handleClose,
  onViewDetails,
  onEdit,
  onDelete,
  onRestore,
}) => {
  const { t } = useTranslate();
  const { haveAccess } = usePermission('medicalRecords');

  const canViewDetails = haveAccess('viewDetails');
  const canEdit = haveAccess('edit');
  const canRestore = haveAccess('restore');
  const canDelete = haveAccess('delete');

  const open = Boolean(anchorEl) || Boolean(mousePos);
  const isDeleted = Boolean(row.isDeleted);

  const canActionDeleteOrRestore = isDeleted ? canRestore : canDelete;

  if (!canViewDetails && !canEdit && !canActionDeleteOrRestore) {
    return null;
  }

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
        {canViewDetails && (
          <MenuItem
            onClick={() => {
              handleClose();
              onViewDetails(row);
            }}
          >
            {t('medical_records.actions.view_details')}
          </MenuItem>
        )}

        {canEdit && (
          <MenuItem
            onClick={() => {
              handleClose();
              onEdit(row);
            }}
          >
            {t('medical_records.actions.edit')}
          </MenuItem>
        )}

        {isDeleted
          ? canRestore && (
              <MenuItem
                onClick={() => {
                  handleClose();
                  if (onRestore) onRestore(row);
                }}
                sx={{ color: 'info.main' }}
              >
                {t('medical_records.actions.restore')}
              </MenuItem>
            )
          : canDelete && (
              <MenuItem
                onClick={() => {
                  handleClose();
                  onDelete(row);
                }}
                sx={{ color: 'error.main' }}
              >
                {t('medical_records.actions.delete')}
              </MenuItem>
            )}
      </CustomPopover>
    </>
  );
};

MedicalRecordDropdownActions.propTypes = {
  row: PropTypes.object.isRequired,
  anchorEl: PropTypes.any,
  mousePos: PropTypes.object,
  handleIconClick: PropTypes.func.isRequired,
  handleClose: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onRestore: PropTypes.func,
};

export default MedicalRecordDropdownActions;
