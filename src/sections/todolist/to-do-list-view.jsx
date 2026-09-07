// Import from MUI
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Import from Components
import { useTable } from '@/components/table';
import Iconify from 'src/components/iconify';
import FilterBtn from 'src/components/shared/filter-btn';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';
import SearchField from 'src/components/shared/search-field';
import SortBtn from 'src/components/shared/sort-btn';
import ViewToggle from 'src/components/view-toggle';

// Import from Routes & Services
import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

// Import from Local Files (ToDo Feature)
import ToDoConfirmDialogs from './confirm-dialog';
import ToDoGridView from './view/to-do-grid-view';
import ToDoListView from './view/todolist-list-view';
import ToDoListPopups from './todo-list-popups';
import { useToDoListView } from './hooks/use-todo-view';
import { useTranslate } from '@/locales';

// ----------------------------------------------------------------------

export default function ToDosListView() {
  const { page, setPage } = useTable({ defaultOrderBy: 'username' });
  const router = useRouter();

  const {
    view,
    setView,
    filters,
    isLoading,
    submitFilters,
    handleClearFilters,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    sortBy,
    handleSortChange,
    canAddTask,
    modal,
    openModal,
    closeModal,
    confirm,
    openConfirm,
    closeConfirm,
    handleChangePriority,
    handleChangeStatus,
    handleDeleteTask,
  } = useToDoListView({ setPage });

  const { t } = useTranslate();

  return (
    <Container maxWidth={false}>
      {isLoading && <LoaderOverlay />}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography variant="h5">{t('todo_list.title')}</Typography>
        <Stack direction="row" gap={1} alignItems="center">
          <ViewToggle {...{ view, setView }} />
          {canAddTask && (
            <Button
              variant="contained"
              color="primary"
              sx={{ gap: 0.5 }}
              onClick={() => openModal('create')}
            >
              <Iconify icon="line-md:plus" width={13} height={13} />
              {t('todo_list.new_todo')}
            </Button>
          )}
        </Stack>
      </Stack>
      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'system.greyLight' }} />
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <SearchField
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          placeholder={t('todo_list.search_placeholder')}
          sx={{ width: 250 }}
        />

        <Stack direction="row" gap={1} alignItems="center">
          <FilterBtn onClick={() => openModal('filters', filters)} />

          <SortBtn
            label={t('todo_list.sort_by')}
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
          >
            <MenuItem value="">None</MenuItem>

            <MenuItem value="due_date_desc">{t('todo_list.sort.due_date_desc')}</MenuItem>

            <MenuItem value="due_date_asc">{t('todo_list.sort.due_date_asc')}</MenuItem>
          </SortBtn>
        </Stack>
      </Stack>
      {view === 'list' && (
        <ToDoListView
          onDeleteClicked={(task) => openConfirm('delete', task)}
          onEditClicked={(task) => openModal('edit', task)}
          handleChangePriority={handleChangePriority}
          handleChangeStatus={handleChangeStatus}
          filters={filters}
          onViewDetailsClicked={(todo) => router.push(paths.dashboard.todoList.details(todo.id))}
          view={view}
          debouncedSearchValue={debouncedSearchValue}
          sortBy={sortBy}
        />
      )}
      {view === 'grid' && (
        <ToDoGridView
          filters={filters}
          debouncedSearchValue={debouncedSearchValue}
          onDeleteClicked={(task) => openConfirm('delete', task)}
          onEditClicked={(task) => openModal('edit', task)}
          handleChangePriority={handleChangePriority}
          handleChangeStatus={handleChangeStatus}
          onViewDetailsClicked={(todo) => router.push(paths.dashboard.todoList.details(todo.id))}
          sortBy={sortBy}
          view={view}
          page={page}
        />
      )}

      <ToDoListPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={submitFilters}
        handleClearFilters={handleClearFilters}
      />

      <ToDoConfirmDialogs
        confirm={confirm}
        closeConfirm={closeConfirm}
        loading={isLoading}
        onDelete={handleDeleteTask}
      />
    </Container>
  );
}
