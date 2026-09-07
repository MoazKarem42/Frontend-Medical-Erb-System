// Import from React
import { useState } from 'react';
import i18next from 'i18next';

// Import from MUI
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material';
import { LoadingButton } from '@mui/lab';

// Import from Components & hooks
import { LoadingScreen } from 'src/components/loading-screen';
import { useSettingsContext } from 'src/components/settings';
import BackHead from 'src/components/shared/back-head';
import NoDataFound from 'src/components/shared/no-data-found';
import { useParams } from '@/routes/hooks';
import { usePermission } from '@/hooks/use-permission';
import { permissions } from '@/constants/permissions';

// Import from Local Files
import ToDoListInfo from './to-do-list-info';

// Import from Services & API
import { useGetToDoListDetails } from '@/services/to-do-list/queries';
import { useToDoListView } from '@/sections/todolist/hooks/use-todo-view';
import ToDoConfirmDialogs from '@/sections/todolist/confirm-dialog';
import ToDoListPopups from '@/sections/todolist/todo-list-popups';
import { useTranslate } from '@/locales';

const ToDoListDetailsView = ({ id }) => {
  const { id: taskIdParam } = useParams();
  const {
    isLoading,
    modal,
    openModal,
    closeModal,
    confirm,
    openConfirm,
    closeConfirm,
    handleChangeStatus,
    handleDeleteTask,
  } = useToDoListView({ setPage: () => {}, taskIdParam });

  const settings = useSettingsContext();
  const theme = useTheme();
  const [statusLoading, setStatusLoading] = useState(false);
  const { t } = useTranslate();
  const {
    isLoading: isLoadingTodo,
    data,
    error,
  } = useGetToDoListDetails(i18next.language, true, { id });

  const isDone = data?.status === 'done';

  const { haveAccess } = usePermission();
  const canChangeToDone =
    haveAccess(permissions.tasks.changeStatus) && haveAccess(permissions.tasks.change);
  const canEditTask = haveAccess(permissions.tasks.change);
  const canDeleteTask = haveAccess(permissions.tasks.delete);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <Stack
        mb={2}
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        justifyContent="space-between"
        alignItems="center"
      >
        <Stack>
          <BackHead title="To-Do Details" />
        </Stack>

        <Stack direction="row" gap={1} alignItems="center">
          {canDeleteTask && (
            <Button
              variant="outlined"
              bgcolor={theme.palette.background.paper}
              onClick={() => {
                openConfirm('delete', data);
              }}
              sx={{
                gap: 0.5,
                boxShadow: theme.customShadows.primary,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {t('todo_list.details_page.delete')}
            </Button>
          )}

          {canChangeToDone && (
            <LoadingButton
              loading={statusLoading}
              variant="outlined"
              color="success"
              bgcolor={theme.palette.background.paper}
              disabled={isDone || statusLoading}
              onClick={() => handleChangeStatus(data, 'done')}
              sx={{
                gap: 0.5,
                boxShadow: theme.customShadows.primary,
              }}
            >
              {isDone ? t('todo_list.status.done') : t('todo_list.details_page.mark_as_done')}
            </LoadingButton>
          )}
          {canEditTask && (
            <Button
              variant="contained"
              color="primary"
              sx={{ gap: 0.5 }}
              onClick={() => openModal('edit', data)}
            >
              {t('todo_list.details_page.edit')}
            </Button>
          )}
        </Stack>
      </Stack>

      {isLoadingTodo && <LoadingScreen />}
      {error && <NoDataFound title={error.message} />}
      {!isLoadingTodo && !data && <NoDataFound title="No todo Found" />}

      {data && (
        <>
          <ToDoListInfo row={data} handleChangeStatus={handleChangeStatus} />
        </>
      )}

      <ToDoListPopups modal={modal} closeModal={closeModal} />

      <ToDoConfirmDialogs
        confirm={confirm}
        closeConfirm={closeConfirm}
        loading={isLoading}
        onDelete={handleDeleteTask}
      />
    </Container>
  );
};

export default ToDoListDetailsView;
