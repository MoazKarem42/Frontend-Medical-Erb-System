import PropTypes from 'prop-types';
import { Draggable, Droppable, DragDropContext } from '@hello-pangea/dnd';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { useTranslate } from 'src/locales';
import Iconify from 'src/components/iconify';

import ReminderCard from './reminder-card';
import { kanbanBoardStyle, kanbanColumnStyle, kanbanColumnHeaderStyle } from '../../styles';
import { useRemindersKanbanView } from '../../hooks/use-kanban-view';

// ----------------------------------------------------------------------

export default function RemindersKanbanView({
  reminders = [],
  onEdit,
  onViewDetails,
  onDelete,
  onWhatsApp,
  onChangeStatus,
}) {
  const { t } = useTranslate();
  const theme = useTheme();

  const { columnsData, handleDragEnd } = useRemindersKanbanView({
    reminders,
    onChangeStatus,
  });

  return (
    <Box sx={kanbanBoardStyle}>
      <DragDropContext onDragEnd={handleDragEnd}>
        {columnsData.map((column) => (
          <Droppable key={column.id} droppableId={column.id}>
            {(provided, snapshot) => (
              <Box
                ref={provided.innerRef}
                {...provided.droppableProps}
                sx={kanbanColumnStyle(theme, snapshot.isDraggingOver)}
              >
                {/* Column Header */}
                <Box sx={kanbanColumnHeaderStyle(theme, column.id)}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Iconify icon={column.icon} width={20} />
                    <Typography variant="subtitle2" fontWeight={700}>
                      {column.title}
                    </Typography>
                  </Stack>

                  <Chip
                    size="small"
                    label={column.items.length}
                    color={column.color}
                    variant="soft"
                    sx={{ height: 22, fontSize: 12, fontWeight: 700 }}
                  />
                </Box>

                {/* Column Body Cards */}
                <Box
                  sx={{
                    minHeight: 450,
                    maxHeight: 'calc(100vh - 280px)',
                    overflowY: 'auto',
                    pr: 0.5,
                  }}
                >
                  {column.items.length === 0 ? (
                    <Box
                      sx={{
                        py: 6,
                        textAlign: 'center',
                        color: 'text.disabled',
                        border: `1px dashed ${theme.palette.divider}`,
                        borderRadius: 2,
                        bgcolor: 'background.paper',
                      }}
                    >
                      <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                        {t('reminders.empty_column') || 'Drag cards here'}
                      </Typography>
                    </Box>
                  ) : (
                    column.items.map((reminder, index) => {
                      const reminderId = String(reminder._id || reminder.id || index);

                      return (
                        <Draggable key={reminderId} draggableId={reminderId} index={index}>
                          {(dragProvided, dragSnapshot) => (
                            <ReminderCard
                              reminder={reminder}
                              isDragging={dragSnapshot.isDragging}
                              provided={dragProvided}
                              onEdit={onEdit}
                              onViewDetails={onViewDetails}
                              onDelete={onDelete}
                              onWhatsApp={onWhatsApp}
                              onChangeStatus={onChangeStatus}
                            />
                          )}
                        </Draggable>
                      );
                    })
                  )}
                  {provided.placeholder}
                </Box>
              </Box>
            )}
          </Droppable>
        ))}
      </DragDropContext>
    </Box>
  );
}

RemindersKanbanView.propTypes = {
  reminders: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onWhatsApp: PropTypes.func.isRequired,
  onChangeStatus: PropTypes.func.isRequired,
};
