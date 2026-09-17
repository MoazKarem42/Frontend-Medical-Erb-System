import { useMemo, useCallback } from 'react';
import { useTranslate } from 'src/locales';

// ----------------------------------------------------------------------

export const COLUMN_CONFIGS = [
  {
    id: 'pending',
    titleKey: 'reminders.status.pending',
    defaultTitle: 'Pending Reminders',
    icon: 'solar:clock-circle-bold-duotone',
    color: 'warning',
  },
  {
    id: 'sent',
    titleKey: 'reminders.status.sent',
    defaultTitle: 'Sent / Delivered',
    icon: 'solar:check-circle-bold-duotone',
    color: 'success',
  },
  {
    id: 'cancelled',
    titleKey: 'reminders.status.cancelled',
    defaultTitle: 'Cancelled',
    icon: 'solar:close-circle-bold-duotone',
    color: 'error',
  },
];

export function useRemindersKanbanView({ reminders = [], onChangeStatus }) {
  const { t } = useTranslate();

  const columnsData = useMemo(
    () =>
      COLUMN_CONFIGS.map((col) => ({
        ...col,
        title: t(col.titleKey) || col.defaultTitle,
        items: reminders.filter((item) => (item.status || 'pending').toLowerCase() === col.id),
      })),
    [reminders, t]
  );

  const handleDragEnd = useCallback(
    (result) => {
      const { source, destination, draggableId } = result;

      if (!destination) return;

      // Dropped in same column at same position
      if (source.droppableId === destination.droppableId && source.index === destination.index) {
        return;
      }

      // Moved to a different column
      if (source.droppableId !== destination.droppableId) {
        const movedItem = reminders.find((r) => String(r._id || r.id) === String(draggableId));

        if (movedItem && onChangeStatus) {
          onChangeStatus(movedItem, destination.droppableId);
        }
      }
    },
    [reminders, onChangeStatus]
  );

  return {
    columnsData,
    handleDragEnd,
  };
}
