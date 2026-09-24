import PropTypes from 'prop-types';

import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';

import { useTranslate } from 'src/locales';
import Iconify from 'src/components/iconify';

import { usePermission } from '@/hooks/use-permission';

import { useReminderDropdownActions } from './hooks/use-dropdown-actions';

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
  const { haveAccess } = usePermission('reminders');

  const canView = haveAccess('viewDetails');
  const canWhatsApp = haveAccess('whatsapp');
  const canEdit = haveAccess('edit');
  const canCancel = haveAccess(['cancel', 'delete', 'edit']);

  const {
    open,
    handleOpen,
    handleClose,
    handleViewDetails,
    handleWhatsApp,
    handleEdit,
    handleMarkAsSent,
    handleDelete,
  } = useReminderDropdownActions({
    row,
    onEdit,
    onViewDetails,
    onDelete,
    onWhatsApp,
    onChangeStatus,
  });

  if (!canView && !canWhatsApp && !canEdit && !canCancel) {
    return null;
  }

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
        {canView && (
          <MenuItem onClick={handleViewDetails}>
            {t('common.view') || 'View Details'}
          </MenuItem>
        )}

        {canWhatsApp && (
          <MenuItem onClick={handleWhatsApp}>
            {t('reminders.actions.send_whatsapp') || 'Send WhatsApp'}
          </MenuItem>
        )}

        {canEdit && (
          <MenuItem onClick={handleEdit}>
            {t('common.edit') || 'Edit'}
          </MenuItem>
        )}

        {canEdit && row.status !== 'sent' && (
          <MenuItem onClick={handleMarkAsSent}>
            {t('reminders.actions.mark_as_sent') || 'Mark as Sent'}
          </MenuItem>
        )}

        {canCancel && row.status !== 'cancelled' && (
          <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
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