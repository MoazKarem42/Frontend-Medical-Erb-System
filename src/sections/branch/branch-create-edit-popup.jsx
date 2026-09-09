import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { LoadingButton } from '@mui/lab';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, {
  RHFDate,
  RHFSelect,
  RHFTextField,
  RHFWeekdayToggle,
} from 'src/components/hook-form';

import useBranchCreateEditPopup from './hooks/use-create-edit-branch';

const BranchCreateEditPopup = (props) => {
  const { handleClose, open, data } = props;

  const {
    t,
    loading,
    methods,
    control,
    errors,
    clinicOptions,
    weekdayOptions,
    onSubmit,
  } = useBranchCreateEditPopup({
    handleClose,
    open,
    data,
  });

  return (
    <PopupModal
      width="large"
      title={data ? t('branches.form.edit_branch') : t('branches.form.add_new_branch')}
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3}>
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="clinic"
              label={t('branches.form.clinic')}
              placeholder={t('branches.form.clinic_placeholder')}
              options={clinicOptions}
              noSearch
            />
            <RHFTextField name="name" label={t('branches.form.name')} />
          </Stack>

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField name="phone" label={t('branches.form.phone')} />
            <RHFTextField name="email" label={t('branches.form.email')} />
          </Stack>

          <RHFTextField name="address" label={t('branches.form.address')} />

          <Stack spacing={1}>
            <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
              {t('branches.form.working_days')}
            </Typography>
            <RHFWeekdayToggle name="workingDays" options={weekdayOptions} />
          </Stack>

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFDate
              name="workStartTime"
              control={control}
              errors={errors}
              label={t('branches.form.work_start_time')}
              placeholder={t('branches.form.work_start_time') || '09:00'}
              showTimeSelect
              showTimeSelectOnly
              showTimeOnly
              timeIntervals={15}
              timeFormat="HH:mm"
              dateFormat="HH:mm"
            />
            <RHFDate
              name="workEndTime"
              control={control}
              errors={errors}
              label={t('branches.form.work_end_time')}
              placeholder={t('branches.form.work_end_time') || '17:00'}
              showTimeSelect
              showTimeSelectOnly
              showTimeOnly
              timeIntervals={15}
              timeFormat="HH:mm"
              dateFormat="HH:mm"
            />
          </Stack>
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <LoadingButton loading={loading} variant="contained" sx={{ py: 1.25 }} type="submit">
            {data ? t('common.save_changes') : t('branches.form.add_new_branch_btn')}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

export default BranchCreateEditPopup;

BranchCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
