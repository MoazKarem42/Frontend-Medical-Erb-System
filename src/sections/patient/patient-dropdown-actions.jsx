import PropTypes from 'prop-types';

import { MenuItem, IconButton } from '@mui/material';

import { useTranslate } from 'src/locales';
import { mainCardStyle } from 'src/shared';

import Iconify from 'src/components/iconify';
import CustomPopover from 'src/components/custom-popover';

const PatientDropdownActions = ({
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
          {t('patients.actions.view_details')}
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleClose();
            onEdit(row);
          }}
        >
          {t('patients.actions.edit')}
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleClose();
            onDelete(row);
          }}
          sx={{ color: 'error.main' }}
        >
          {t('patients.actions.delete')}
        </MenuItem>
      </CustomPopover>
    </>
  );
};

PatientDropdownActions.propTypes = {
  row: PropTypes.object.isRequired,
  anchorEl: PropTypes.any,
  mousePos: PropTypes.object,
  handleIconClick: PropTypes.func.isRequired,
  handleClose: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default PatientDropdownActions;
