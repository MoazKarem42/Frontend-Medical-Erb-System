import { useState } from 'react';

// Import from External Libraries
import i18next from 'i18next';
import { useTheme } from '@mui/material';

// Import from Services
import { useGetAllToDoListGrid } from '@/services/to-do-list/queries';

export const useToDoListGridView = ({
  handleChangeStatus,
  view,
  page,
  debouncedSearchValue,
  sortBy,
  rowsPerPage,
  filters,
}) => {
  const theme = useTheme();
  const [extraData, setExtraData] = useState({});

  const { data: toDoListData } = useGetAllToDoListGrid(i18next.language, view === 'grid', {
    key: 'all-to-do-list-grid',
    page,
    page_size: rowsPerPage,
    sort_by: sortBy,
    search: debouncedSearchValue,
    ...filters,
  });

  const columns = toDoListData
    ? Object.entries(toDoListData).map(([status, { tasks, has_more }]) => {
        const extra = extraData[status] || {};
        const merged = [...tasks, ...(extra.tasks || [])];
        const uniqueTasks = Array.from(new Map(merged.map((l) => [l.id, l])).values());

        return {
          id: status,
          title: status,
          tasks: uniqueTasks,
          has_more: extra.tasks?.length > 0 ? extra.has_more : has_more,
        };
      })
    : [];

  const handleDragEnd = (result) => {
    const { source, destination } = result;

    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    const sourceCol = columns.find((col) => col.id === source.droppableId);

    if (!sourceCol) return;

    const movedLead = sourceCol.tasks[source.index];

    setExtraData((prev) => {
      const newExtra = { ...prev };

      newExtra[sourceCol.id] = {
        ...newExtra[sourceCol.id],
        tasks: (newExtra[sourceCol.id]?.tasks || []).filter((l) => l.id !== movedLead.id),
        has_more: newExtra[sourceCol.id]?.has_more,
      };

      return newExtra;
    });

    if (movedLead?.status !== destination.droppableId) {
      handleChangeStatus(movedLead, destination.droppableId);
    }
  };

  const formatStatusLabel = (status) => {
    if (!status) return '';

    return status
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const renderStatueColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'in_progress':
        return { backgroundColor: 'system.pink' };

      case 'Pending':
        return { backgroundColor: 'warning.main' };

      case 'delayed':
        return { backgroundColor: 'system.orange' };

      case 'canceled':
        return { backgroundColor: 'error.main' };

      case 'done':
        return { backgroundColor: 'success.main' };

      default:
        return { backgroundColor: theme.palette.grey[500] };
    }
  };

  return {
    theme,
    columns,
    handleDragEnd,
    formatStatusLabel,
    renderStatueColor,
  };
};