// Import from MUI
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { LoadingButton } from '@mui/lab';

// libs
import dayjs from 'dayjs';

// Import from Components
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect } from 'src/components/hook-form';
import RHFDate from '@/components/hook-form/rfh-input-date';

// Import from Constants & Utils
import { getTodoListPriority, getTodoListStatus } from '@/utils';
import { useToDoListFilter } from './hooks/use-todo-list-filter';
import { useTranslate } from '@/locales';

const ToDoListFilterPopup = ({ data, onFiltersChange, handleClose, handleClearFilters }) => {
  const {
    loading,
    methods,
    formValues,
    control,
    formState,

    allAssigneesList,
    assigneeSearchTerm,
    setAssigneeSearchTerm,
    handleLoadMoreAssignees,
    assigneesData,
    haveAssigneesAccess,

    onSubmit,
    handleStartDateRangeChange,
    handleDueDateRangeChange,
    handleClear,
  } = useToDoListFilter({
    data,
    onFiltersChange,
    handleClose,
    handleClearFilters,
  });

  const { t } = useTranslate();

  const TODO_LIST_STATUS_OPTIONS = getTodoListStatus(t);
  const TODO_LIST_PRIORITIES_OPTIONS = getTodoListPriority(t);

  return (
    <PopupModal
      width="large"
      title={t('todo_list.todo_list_filter_popup.title')}
      replacedWithCloseBtn={
        <Typography
          onClick={() => {
            handleClear();
          }}
          color="error.main"
          variant="body2"
          sx={{ textDecorationLine: 'underline', cursor: 'pointer' }}
        >
          {t('todo_list.todo_list_filter_popup.buttons.clear_all')}
        </Typography>
      }
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3} mt={2}>
          <Stack flexDirection="row" width="100%" alignItems="start" spacing={3}>
            <RHFSelect
              sx={{ width: '100%' }}
              name="assigned_to"
              label={t('todo_list.todo_list_filter_popup.fields.assigned_to.label')}
              placeholder={t('todo_list.todo_list_filter_popup.fields.assigned_to.placeholder')}
              freeSolo
              options={
                allAssigneesList?.map((assignee) => ({
                  value: assignee.id,
                  label: assignee.username,
                })) || []
              }
              searchFromApi={true}
              searchTerm={assigneeSearchTerm}
              onSearchChange={setAssigneeSearchTerm}
              infiniteScroll={true}
              onLoadMore={handleLoadMoreAssignees}
              hasMore={Boolean(assigneesData?.next)}
              disabled={!haveAssigneesAccess}
            />
          </Stack>

          <Stack flexDirection="row" width="100%" alignItems="start" spacing={3}>
            <RHFSelect
              sx={{ width: '100%' }}
              name="priority"
              label={t('todo_list.todo_list_filter_popup.fields.priority.label')}
              InputLabelProps={{ shrink: true }}
              options={TODO_LIST_PRIORITIES_OPTIONS}
              noSearch={true}
            />

            <RHFSelect
              sx={{ width: '100%' }}
              name="status"
              label={t('todo_list.todo_list_filter_popup.fields.status.label')}
              InputLabelProps={{ shrink: true }}
              options={TODO_LIST_STATUS_OPTIONS}
              noSearch={true}
            />
          </Stack>

          <Stack flexDirection="row" width="100%" alignItems="start" spacing={3}>
            <Box sx={{ flex: 1, minWidth: 200 }}>
              <RHFDate
                control={control}
                name="start_date_range"
                label={t('todo_list.todo_list_filter_popup.fields.start_date_range.label')}
                placeholder={t(
                  'todo_list.todo_list_filter_popup.fields.start_date_range.placeholder'
                )}
                selectsRange
                startDate={
                  formValues?.start_date_from && dayjs(formValues.start_date_from).isValid()
                    ? dayjs(formValues.start_date_from).toDate()
                    : null
                }
                endDate={
                  formValues?.start_date_to && dayjs(formValues.start_date_to).isValid()
                    ? dayjs(formValues.start_date_to).toDate()
                    : null
                }
                handleDateChange={handleStartDateRangeChange}
                dateFormat="yyyy-MM-dd"
                size="small"
                errors={formState?.errors}
                isClearable
                maxDate={
                  formValues?.due_date_from && dayjs(formValues.due_date_from).isValid()
                    ? dayjs(formValues.due_date_from).toDate()
                    : null
                }
              />
            </Box>
            <Box sx={{ flex: 1, minWidth: 200 }}>
              <RHFDate
                control={control}
                name="due_date_range"
                label={t('todo_list.todo_list_filter_popup.fields.due_date_range.label')}
                placeholder={t(
                  'todo_list.todo_list_filter_popup.fields.due_date_range.placeholder'
                )}
                selectsRange
                startDate={
                  formValues?.due_date_from && dayjs(formValues.due_date_from).isValid()
                    ? dayjs(formValues.due_date_from).toDate()
                    : null
                }
                endDate={
                  formValues?.due_date_to && dayjs(formValues.due_date_to).isValid()
                    ? dayjs(formValues.due_date_to).toDate()
                    : null
                }
                handleDateChange={handleDueDateRangeChange}
                dateFormat="yyyy-MM-dd"
                size="small"
                errors={formState?.errors}
                isClearable
                minDate={
                  formValues?.start_date_from && dayjs(formValues.start_date_from).isValid()
                    ? dayjs(formValues.start_date_from).toDate()
                    : null
                }
              />
            </Box>
          </Stack>

          <Stack direction="row" gap={2} my={3} pt={6} justifyContent="end">
            <Button onClick={handleClose} variant="outlined" type="button">
              {t('todo_list.todo_list_filter_popup.buttons.cancel')}
            </Button>
            <LoadingButton loading={loading} variant="contained" sx={{ py: 1.25 }} type="submit">
              {t('todo_list.todo_list_filter_popup.buttons.filter')}
            </LoadingButton>
          </Stack>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

export default ToDoListFilterPopup;
