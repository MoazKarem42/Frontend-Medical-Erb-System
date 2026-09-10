import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, {
  RHFDate,
  RHFSelect,
  RHFTextField,
} from 'src/components/hook-form';

import useAppointmentCreateEditPopup from './hooks/use-create-edit-appointment';

const AppointmentCreateEditPopup = (props) => {
  const { handleClose, open, data } = props;

  const {
    t,
    loading,
    methods,
    control,
    errors,
    branchOptions,
    doctorOptions,
    patientOptions,
    typeOptions,
    statusOptions,
    selectedDoctor,
    filterDate,
    filterTime,
    minTime,
    maxTime,
    onSubmit,
  } = useAppointmentCreateEditPopup({
    handleClose,
    open,
    data,
  });

  return (
    <PopupModal
      width="large"
      title={data ? t('appointments.form.edit_appointment') : t('appointments.form.add_new_appointment')}
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5}>
          {/* Patient & Doctor */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="patient"
              label={t('appointments.form.patient')}
              placeholder={t('appointments.form.patient_placeholder')}
              options={patientOptions}
              noSearch={false}
            />
            <RHFSelect
              name="doctor"
              label={t('appointments.form.doctor')}
              placeholder={t('appointments.form.doctor_placeholder')}
              options={doctorOptions}
              noSearch={false}
            />
          </Stack>

          {/* Doctor Schedule Information */}
          {selectedDoctor && (selectedDoctor.workingDays?.length > 0 || selectedDoctor.workStartTime) && (
            <Box sx={{ p: 1.5, bgcolor: 'background.neutral', borderRadius: 1 }}>
              <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary', display: 'block', mb: 0.5 }}>
                {t('appointments.form.doctor_schedule')}:
              </Typography>
              {selectedDoctor.workingDays?.length > 0 && (
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  {t('appointments.form.working_days')}: {selectedDoctor.workingDays.map((d) => t(`doctors.days.${d.toLowerCase()}`) || d).join(', ')}
                </Typography>
              )}
              {selectedDoctor.workStartTime && selectedDoctor.workEndTime && (
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                  {t('appointments.form.working_hours')}: {selectedDoctor.workStartTime} - {selectedDoctor.workEndTime}
                </Typography>
              )}
            </Box>
          )}

          {/* Branch & Room */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="branch"
              label={t('appointments.form.branch')}
              placeholder={t('appointments.form.branch_placeholder')}
              options={branchOptions}
              noSearch
            />
            {/* <RHFTextField name="room" label={t('appointments.table.room') || 'Room / Clinic'} /> */}
          </Stack>

          {/* Date, Start Time & Duration */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFDate
              name="date"
              control={control}
              errors={errors}
              label={t('appointments.form.date')}
              placeholder="YYYY-MM-DD"
              dateFormat="yyyy-MM-dd"
              filterDate={filterDate}
            />
            <RHFDate
              name="startTime"
              control={control}
              errors={errors}
              label={t('appointments.form.start_time')}
              placeholder="HH:mm"
              showTimeSelect
              showTimeSelectOnly
              showTimeOnly
              timeIntervals={15}
              timeFormat="HH:mm"
              dateFormat="HH:mm"
              filterTime={filterTime}
              minTime={minTime}
              maxTime={maxTime}
            />
            <RHFTextField
              name="duration"
              type="number"
              label={t('appointments.form.duration')}
            />
          </Stack>

          {/* End Time & Type */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFDate
              name="endTime"
              control={control}
              errors={errors}
              label={t('appointments.form.end_time')}
              placeholder="HH:mm"
              showTimeSelect
              showTimeSelectOnly
              showTimeOnly
              timeIntervals={15}
              timeFormat="HH:mm"
              dateFormat="HH:mm"
              filterTime={filterTime}
              minTime={minTime}
              maxTime={maxTime}
            />
            <RHFSelect
              name="type"
              label={t('appointments.form.type')}
              placeholder={t('appointments.form.type_placeholder')}
              options={typeOptions}
              noSearch
            />
          </Stack>

          {/* Status & Fee */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="status"
              label={t('appointments.form.status')}
              placeholder={t('appointments.form.status_placeholder')}
              options={statusOptions}
              noSearch
            />
            <RHFTextField
              name="fee"
              type="number"
              label={t('appointments.form.fee')}
            />
          </Stack>

          {/* Reason for Visit */}
          <RHFTextField
            name="reason"
            label={t('appointments.form.reason')}
          />

          {/* Notes */}
          <RHFTextField
            name="notes"
            label={t('appointments.form.notes')}
            multiline
            rows={2}
          />
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <LoadingButton loading={loading} variant="contained" sx={{ py: 1.25 }} type="submit">
            {data ? t('common.save_changes') : t('appointments.form.add_new_appointment_btn')}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

AppointmentCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};

export default AppointmentCreateEditPopup;
