import PropTypes from 'prop-types';
import { useState, useCallback } from 'react';

import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function ReminderDropdownActions({
  row,
  onEdit,
  onViewDetails,
  onDelete,
  onWhatsApp,
  onChangeStatus,
}) {
  const { t } = useTranslate();
  const [open, setOpen] = useState(null);

  const handleOpen = useCallback((event) => {
    event.stopPropagation();
    setOpen(event.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(null);
  }, []);

  return (
    <>
      <IconButton size="small" color={open ? 'inherit' : 'default'} onClick={handleOpen}>
        <Iconify icon="eva:more-vertical-fill" />
      </IconButton>

      <Menu
        anchorEl={open}
        open={Boolean(open)}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem
          onClick={() => {
            handleClose();
            onViewDetails(row);
          }}
        >
          {t('common.view') || 'View Details'}
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleClose();
            onWhatsApp(row);
          }}
        >
          {t('reminders.actions.send_whatsapp') || 'Send WhatsApp'}
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleClose();
            onEdit(row);
          }}
        >
          {t('common.edit') || 'Edit'}
        </MenuItem>

        {row.status !== 'sent' && (
          <MenuItem
            onClick={() => {
              handleClose();
              onChangeStatus(row, 'sent');
            }}
          >
            {t('reminders.actions.mark_as_sent') || 'Mark as Sent'}
          </MenuItem>
        )}

        {row.status !== 'cancelled' && (
          <MenuItem
            onClick={() => {
              handleClose();
              onDelete(row);
            }}
            sx={{ color: 'error.main' }}
          >
            {t('reminders.actions.cancel_reminder') || 'Cancel Reminder'}
          </MenuItem>
        )}
      </Menu>
    </>
  );
}

ReminderDropdownActions.propTypes = {
  row: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onWhatsApp: PropTypes.func.isRequired,
  onChangeStatus: PropTypes.func.isRequired,
};