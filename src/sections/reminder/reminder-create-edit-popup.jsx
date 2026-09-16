
import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import LoadingButton from '@mui/lab/LoadingButton';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFDate, RHFSelect, RHFTextField } from 'src/components/hook-form';

import useCreateEditReminder from './hooks/use-create-edit-reminder';

// ----------------------------------------------------------------------

export default function ReminderCreateEditPopup({ handleClose, open, data, patientId }) {
  const {
    t,
    methods,
    loading,
    watchedType,
    patientOptions,
    doctorOptions,
    branchOptions,
    appointmentOptions,
    onSubmit,
  } = useCreateEditReminder({
    handleClose,
    open,
    data,
    patientId,
  });

  const typeOptions = [
    { value: 'custom', label: t('reminders.types.custom') || 'Custom Reminder' },
    { value: 'appointment', label: t('reminders.types.appointment') || 'Appointment Reminder' },
    { value: 'follow_up', label: t('reminders.types.follow_up') || 'Medical Follow-up' },
  ];

  return (
    <PopupModal
      width="large"
      title={data ? t('reminders.form.edit_title') || 'Edit Reminder' : t('reminders.form.add_title') || 'Add Reminder'}
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5}>
          {/* Patient & Branch */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            {!patientId && (
              <RHFSelect
                name="patient"
                label={t('reminders.form.patient') || 'Patient'}
                placeholder={t('reminders.form.select_patient') || 'Select Patient'}
                options={patientOptions}
                noSearch={false}
              />
            )}

            <RHFSelect
              name="branch"
              label={t('reminders.form.branch') || 'Branch'}
              placeholder={t('reminders.form.select_branch') || 'Select Branch'}
              options={branchOptions}
              noSearch={false}
            />
          </Stack>

          {/* Doctor & Type */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="doctor"
              label={t('reminders.form.doctor') || 'Doctor (Optional)'}
              placeholder={t('reminders.form.select_doctor') || 'Select Doctor'}
              options={doctorOptions}
              noSearch={false}
            />

            <RHFSelect
              name="type"
              label={t('reminders.form.type') || 'Reminder Type'}
              options={typeOptions}
            />
          </Stack>

          {/* Linked Appointment (if type is appointment) */}
          {watchedType === 'appointment' && (
            <RHFSelect
              name="appointment"
              label={t('reminders.form.appointment') || 'Linked Appointment (Optional)'}
              placeholder={t('reminders.form.select_appointment') || 'Select Appointment'}
              options={appointmentOptions}
              noSearch={false}
            />
          )}

          {/* Reminder Date */}
          <RHFDate
            name="reminderDate"
            label={t('reminders.form.reminder_date') || 'Reminder Due Date'}
          />

          {/* Custom Message */}
          <RHFTextField
            name="message"
            label={t('reminders.form.message') || 'Custom Message (Optional)'}
            placeholder={
              t('reminders.form.message_placeholder') ||
              'Leave empty to auto-generate a professional WhatsApp notification message'
            }
            multiline
            rows={3}
          />

          {/* Form Actions */}
          <Stack direction="row" spacing={1.5} justifyContent="flex-end" pt={1}>
            <LoadingButton
              type="submit"
              variant="contained"
              color="primary"
              loading={loading}
              sx={{ px: 3 }}
            >
              {data ? t('common.save_changes') || 'Save Changes' : t('reminders.actions.create') || 'Create Reminder'}
            </LoadingButton>
          </Stack>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

ReminderCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  patientId: PropTypes.string,
};
