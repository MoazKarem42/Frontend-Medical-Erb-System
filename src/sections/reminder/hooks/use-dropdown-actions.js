import { useState, useCallback } from 'react';

// ----------------------------------------------------------------------

export function useReminderDropdownActions({
  row,
  onEdit,
  onViewDetails,
  onDelete,
  onWhatsApp,
  onChangeStatus,
}) {
  const [open, setOpen] = useState(null);

  const handleOpen = useCallback((event) => {
    event.stopPropagation();
    setOpen(event.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(null);
  }, []);

  const handleViewDetails = useCallback(() => {
    handleClose();
    if (onViewDetails) onViewDetails(row);
  }, [handleClose, onViewDetails, row]);

  const handleWhatsApp = useCallback(() => {
    handleClose();
    if (onWhatsApp) onWhatsApp(row);
  }, [handleClose, onWhatsApp, row]);

  const handleEdit = useCallback(() => {
    handleClose();
    if (onEdit) onEdit(row);
  }, [handleClose, onEdit, row]);

  const handleMarkAsSent = useCallback(() => {
    handleClose();
    if (onChangeStatus) onChangeStatus(row, 'sent');
  }, [handleClose, onChangeStatus, row]);

  const handleDelete = useCallback(() => {
    handleClose();
    if (onDelete) onDelete(row);
  }, [handleClose, onDelete, row]);

  return {
    open,
    handleOpen,
    handleClose,
    handleViewDetails,
    handleWhatsApp,
    handleEdit,
    handleMarkAsSent,
    handleDelete,
  };
}
