// Import from External Libraries
import PropTypes from 'prop-types';
import dayjs from 'dayjs';

// Import from MUI
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { LoadingButton } from '@mui/lab';

// Import from Components
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';
import RHFDate from '@/components/hook-form/rfh-input-date';

// Import from Helpers & Utils
import { getTodoListPriority, getTodoListStatus } from '@/utils';

// Import from hooks
import { useToDoListCreateEditPopup } from './hooks/use-todo-create-edit-popup';
import { useTranslate } from '@/locales';

const ToDoListCreateEditPopup = ({ data, handleClose, open }) => {
  const {
    loading,
    methods,
    control,
    values,
    onSubmit,

    // users
    allUsersList,
    userSearchTerm,
    setUserSearchTerm,
    handleLoadMoreUsers,
    usersData,

    haveUsersAccess,
    haveChangeStatusAccess,

    handleDueDateChange,
    handleStartDateChange,
  } = useToDoListCreateEditPopup({
    data,
    handleClose,
  });

  const { t } = useTranslate();

  const TODO_LIST_STATUS_OPTIONS = getTodoListStatus(t);
  const TODO_LIST_PRIORITIES_OPTIONS = getTodoListPriority(t);

  return (
    <PopupModal
      width="large"
      title={
        data
          ? t('todo_list.todo_create_edit_popup.title_edit')
          : t('todo_list.todo_create_edit_popup.title_create')
      }
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack flexDirection="column" spacing={1.5}>
          {/* Title + User */}
          <Stack flexDirection="row" width="100%" alignItems="start" spacing={2}>
            <RHFTextField
              sx={{ width: '100%' }}
              name="title"
              label={t('todo_list.todo_create_edit_popup.fields.title.label')}
            />

            <RHFSelect
              sx={{ width: '100%' }}
              name="assigned_to"
              label={t('todo_list.todo_create_edit_popup.fields.assigned_to.label')}
              placeholder={t('todo_list.todo_create_edit_popup.fields.assigned_to.placeholder')}
              freeSolo
              options={
                allUsersList?.map((user) => ({
                  value: user.id,
                  label: user.username,
                })) || []
              }
              searchTerm={userSearchTerm}
              onSearchChange={setUserSearchTerm}
              infiniteScroll
              onLoadMore={handleLoadMoreUsers}
              hasMore={Boolean(usersData?.next)}
              disabled={!haveUsersAccess}
            />
          </Stack>

          {/* Description */}
          <Stack flexDirection="row" width="100%" alignItems="start" spacing={4}>
            <RHFTextField
              name="description"
              label={t('todo_list.todo_create_edit_popup.fields.description.label')}
              type="textarea"
              multiline
              maxRows={4}
              minRows={3}
            />
          </Stack>

          {/* Dates */}
          <Stack flexDirection="row" width="100%" spacing={2}>
            <RHFDate
              control={control}
              name="start_date"
              selected={
                values?.start_date && dayjs(values.start_date).isValid()
                  ? dayjs(values.start_date).toDate()
                  : null
              }
              id="Start Date"
              showTimeSelect
              timeIntervals={30}
              dateFormat="yyyy-MM-dd HH:mm"
              handleDateChange={handleStartDateChange}
              label={t('todo_list.todo_create_edit_popup.fields.start_date.label')}
              showInCenter
              minDate={new Date()}
              maxDate={
                values?.due_date && dayjs(values.due_date).isValid()
                  ? dayjs(values.due_date).toDate()
                  : null
              }
            />

            <RHFDate
              control={control}
              name="due_date"
              selected={
                values?.due_date && dayjs(values.due_date).isValid()
                  ? dayjs(values.due_date).toDate()
                  : null
              }
              id="Due Date"
              showTimeSelect
              timeIntervals={30}
              dateFormat="yyyy-MM-dd HH:mm"
              handleDateChange={handleDueDateChange}
              label={t('todo_list.todo_create_edit_popup.fields.due_date.label')}
              showInCenter
              minDate={
                values?.start_date && dayjs(values.start_date).isValid()
                  ? dayjs(values.start_date).toDate()
                  : null
              }
            />
          </Stack>

          {/* Priority + Status */}
          <Stack flexDirection="row" width="100%" alignItems="start" spacing={2}>
            <RHFSelect
              sx={{ width: '100%' }}
              name="priority"
              label={t('todo_list.todo_create_edit_popup.fields.priority.label')}
              placeholder={t('todo_list.todo_create_edit_popup.fields.priority.placeholder')}
              InputLabelProps={{ shrink: true }}
              options={TODO_LIST_PRIORITIES_OPTIONS}
              noSearch
            />

            <RHFSelect
              sx={{ width: '100%' }}
              name="status"
              label={t('todo_list.todo_create_edit_popup.fields.status.label')}
              placeholder={t('todo_list.todo_create_edit_popup.fields.status.placeholder')}
              InputLabelProps={{ shrink: true }}
              options={TODO_LIST_STATUS_OPTIONS}
              noSearch
              disabled={!haveChangeStatusAccess}
            />
          </Stack>
        </Stack>

        {/* Actions */}
        <Stack direction="row" gap={2} my={3} pt={6} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('todo_list.todo_create_edit_popup.buttons.cancel')}
          </Button>

          <LoadingButton loading={loading} variant="contained" type="submit">
            {data
              ? t('todo_list.todo_create_edit_popup.buttons.save')
              : t('todo_list.todo_create_edit_popup.buttons.create')}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

export default ToDoListCreateEditPopup;

ToDoListCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
