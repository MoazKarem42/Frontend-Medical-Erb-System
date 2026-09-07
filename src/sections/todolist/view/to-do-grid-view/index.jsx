// Import from External Libraries
import { DragDropContext, Draggable, Droppable } from '@hello-pangea/dnd';

// Import from MUI
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Import from Local Files
import ToDoListCard from './to-do-list-card';
import { ToDoColumnTitle } from './styles';
import { useToDoListGridView } from '../../hooks/use-todo-list-grid-view';

const ToDoListGridView = ({
  onEditClicked,
  handleChangePriority,
  handleChangeStatus,
  onViewDetailsClicked,
  onDeleteClicked,
  view,
  page,
  debouncedSearchValue,
  sortBy,
  rowsPerPage,
  filters,
}) => {
  const { theme, columns, handleDragEnd, formatStatusLabel, renderStatueColor } =
    useToDoListGridView({
      handleChangeStatus,
      view,
      page,
      debouncedSearchValue,
      sortBy,
      rowsPerPage,
      filters,
    });

  return (
    <Box sx={{ display: 'flex', overflowX: 'auto', gap: 1, p: 2, width: '100%' }}>
      <DragDropContext onDragEnd={handleDragEnd}>
        {columns.map((column) => (
          <Droppable key={column.id} droppableId={column.id}>
            {(provided) => (
              <Box
                ref={provided.innerRef}
                {...provided.droppableProps}
                sx={{
                  minWidth: 300,
                  maxWidth: 300,
                  flexShrink: 0,
                  borderRadius: 2,
                  p: 1,
                }}
              >
                <Stack sx={ToDoColumnTitle} direction="row" alignItems="center" gap={1}>
                  <Box className="bullet" sx={renderStatueColor(column.id)} />

                  <Typography variant="body2" fontWeight={500}>
                    {formatStatusLabel(column.title)}
                  </Typography>

                  <Typography variant="caption" fontWeight={500} className="count">
                    {column?.tasks.length}
                  </Typography>
                </Stack>

                <Box sx={{ height: 500, overflowY: 'auto', p: 1 }}>
                  {column.tasks.map((task, index) => (
                    <Draggable
                      key={task.id.toString()}
                      draggableId={task.id.toString()}
                      index={index}
                    >
                      {(provided, snapshot) => (
                        <ToDoListCard
                          {...{
                            theme,
                            provided,
                            snapshot,
                            task,
                            onEditClicked,
                            handleChangePriority,
                            handleChangeStatus,
                            onViewDetailsClicked,
                            onDeleteClicked,
                          }}
                        />
                      )}
                    </Draggable>
                  ))}

                  {provided.placeholder}
                </Box>
              </Box>
            )}
          </Droppable>
        ))}
      </DragDropContext>
    </Box>
  );
};

export default ToDoListGridView;
