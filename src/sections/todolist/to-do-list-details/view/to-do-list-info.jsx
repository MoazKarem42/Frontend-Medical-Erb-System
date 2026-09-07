import Status from '@/components/status/Status';
import { Box, Stack, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { mainCardStyle } from 'src/shared';
import StatusDropdownActions from '../../status-dropdown-actions';
import { usePopover } from '@/components/custom-popover';
import { getTodoListStatus } from '@/utils';
import { useTranslate } from '@/locales';

const ToDoInfo = ({ row, handleChangeStatus }) => {
  const { title, description, assigned_to_data, due_date, status, priority, created_by, comments } =
    row;

  const statusPopover = usePopover();
  const { t } = useTranslate();
  const TODO_LIST_STATUS_OPTIONS = getTodoListStatus(t);

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Stack sx={mainCardStyle} p={{ xs: 1, md: 2, lg: 2 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Stack spacing={0.5}>
                <Typography
                  variant="h5"
                  sx={{
                    textTransform: 'capitalize',
                  }}
                >
                  {title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {description}
                </Typography>
              </Stack>

              <Stack spacing={'10px'}>
                <Typography
                  sx={{
                    textTransform: 'capitalize',
                  }}
                  variant="body2"
                  color="success.main"
                >
                  {t(`todo_list.priority.${priority}`)} {t('todo_list.table.priority')}
                </Typography>
                <Status
                  status={status}
                  isDropdown={true}
                  onClick={statusPopover.onOpen}
                  statusLabel={
                    TODO_LIST_STATUS_OPTIONS.find((option) => option.value === status)?.label
                  }
                />
              </Stack>
            </Box>
            <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'system.greyLight' }} />

            <Stack spacing={2}>
              <Stack flexDirection="row" spacing={'4px'}>
                <Typography variant="body2" fontWeight={700}>
                  {t('todo_list.table.assigned_to')} :
                </Typography>
                <Typography variant="body2" fontWeight={500} color="text.secondary">
                  {assigned_to_data?.username || '~'}
                </Typography>
              </Stack>

              <Stack flexDirection="row" spacing={'4px'}>
                <Typography variant="body2" fontWeight={700}>
                  {t('todo_list.details_page.created_by')} :
                </Typography>
                <Typography variant="body2" fontWeight={500} color="text.secondary">
                  {created_by?.username || '~'}
                </Typography>
              </Stack>

              <Stack flexDirection="row" spacing={'4px'}>
                <Typography variant="body2" fontWeight={700}>
                  {t('todo_list.details_page.created_on')} :
                </Typography>
                <Typography variant="body2" fontWeight={500} color="text.secondary">
                  {due_date || '~'}
                </Typography>
              </Stack>

              {comments &&
                comments?.map((comment, idx) => (
                  <Stack key={idx} flexDirection="row" spacing={'4px'}>
                    <Typography variant="body2" fontWeight={700}>
                      {t('todo_list.details_page.comments')} :
                    </Typography>
                    <Typography variant="body2" fontWeight={500} color="text.secondary">
                      {comment}
                    </Typography>
                  </Stack>
                ))}
            </Stack>
          </Stack>
        </Grid>
        <StatusDropdownActions
          popover={statusPopover}
          {...{
            row,
            handleChangeStatus,
          }}
        />
      </Grid>
    </>
  );
};

export default ToDoInfo;