import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import Iconify from 'src/components/iconify';
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFDate, RHFSelect, RHFTextField } from 'src/components/hook-form';

import useCreateMedicalRecordFromAppointment from './hooks/use-create-medical-record-from-appointment';

// ----------------------------------------------------------------------

export default function CreateMedicalRecordFromAppointmentPopup({
  handleClose,
  open,
  defaultAppointment = null,
}) {
  const {
    t,
    methods,
    control,
    errors,
    loading,
    isLoadingAppointments,
    appointmentOptions,
    selectedAppointment,
    selectedAppointmentDetails,
    watchedAppointmentId,
    onSubmit,
  } = useCreateMedicalRecordFromAppointment({
    handleClose,
    open,
    defaultAppointment,
  });

  return (
    <PopupModal
      width="large"
      title={
        t('appointments.quick_record_modal.title') ||
        'Create Medical Record from Confirmed Appointment'
      }
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5}>
          {/* Subtitle / intro */}
          <Typography variant="body2" color="text.secondary">
            {t('appointments.quick_record_modal.subtitle') ||
              'Select a confirmed appointment to automatically extract core patient and doctor details into a new medical record.'}
          </Typography>

          {/* Confirmed Appointment Select */}
          <Box>
            <RHFSelect
              name="appointment"
              label={
                t('appointments.quick_record_modal.select_appointment') || 'Confirmed Appointment'
              }
              placeholder={
                isLoadingAppointments
                  ? t('common.loading') || 'Loading...'
                  : appointmentOptions.length === 0
                    ? t('appointments.quick_record_modal.no_confirmed_appointments') ||
                      'No confirmed appointments available'
                    : t('appointments.quick_record_modal.appointment_placeholder') ||
                      'Choose a confirmed appointment...'
              }
              options={appointmentOptions}
              disabled={isLoadingAppointments || appointmentOptions.length === 0}
              noSearch={false}
              helperText={
                appointmentOptions.length === 0 && !isLoadingAppointments
                  ? t('appointments.quick_record_modal.no_confirmed_appointments') ||
                    'No confirmed appointments available'
                  : undefined
              }
            />
          </Box>

          {/* Selected Appointment Details Preview Box */}
          {selectedAppointmentDetails && (
            <Box
              sx={{
                p: 2,
                borderRadius: 1.5,
                bgcolor: 'background.neutral',
                border: (theme) => `1px solid ${theme.palette.divider}`,
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                mb={1.5}
                sx={{ color: 'primary.main', fontWeight: 600 }}
              >
                <Iconify icon="solar:clipboard-text-bold" width={20} />
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  {t('appointments.quick_record_modal.appointment_info') || 'Appointment Summary'}
                </Typography>
              </Stack>

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                  gap: 1.5,
                }}
              >
                {/* Patient */}
                <Stack direction="row" spacing={1} alignItems="flex-start">
                  <Iconify
                    icon="solar:user-bold"
                    width={18}
                    sx={{ color: 'text.secondary', mt: 0.2 }}
                  />
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">
                      {t('appointments.quick_record_modal.patient') || 'Patient'}
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {selectedAppointmentDetails.patientName}
                    </Typography>
                    {selectedAppointmentDetails.patientPhone && (
                      <Typography variant="caption" color="text.secondary">
                        {selectedAppointmentDetails.patientPhone}
                      </Typography>
                    )}
                  </Box>
                </Stack>

                {/* Doctor */}
                <Stack direction="row" spacing={1} alignItems="flex-start">
                  <Iconify
                    icon="solar:stethoscope-bold"
                    width={18}
                    sx={{ color: 'text.secondary', mt: 0.2 }}
                  />
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">
                      {t('appointments.quick_record_modal.doctor') || 'Doctor'}
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {selectedAppointmentDetails.doctorName}
                    </Typography>
                    {selectedAppointmentDetails.doctorSpecialty && (
                      <Typography variant="caption" color="text.secondary">
                        {selectedAppointmentDetails.doctorSpecialty}
                      </Typography>
                    )}
                  </Box>
                </Stack>

                {/* Date & Time */}
                <Stack direction="row" spacing={1} alignItems="flex-start">
                  <Iconify
                    icon="solar:calendar-date-bold"
                    width={18}
                    sx={{ color: 'text.secondary', mt: 0.2 }}
                  />
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">
                      {t('appointments.quick_record_modal.date_time') || 'Date & Time'}
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {selectedAppointmentDetails.formattedDate}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {selectedAppointmentDetails.timeRange} ({selectedAppointmentDetails.duration}
                      m)
                    </Typography>
                  </Box>
                </Stack>

                {/* Branch */}
                <Stack direction="row" spacing={1} alignItems="flex-start">
                  <Iconify
                    icon="solar:map-point-bold"
                    width={18}
                    sx={{ color: 'text.secondary', mt: 0.2 }}
                  />
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">
                      {t('appointments.quick_record_modal.branch') || 'Branch'}
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {selectedAppointmentDetails.branchName}
                    </Typography>
                    {selectedAppointmentDetails.reason && (
                      <Typography variant="caption" color="text.secondary" display="block">
                        {t('appointments.quick_record_modal.reason') || 'Reason'}:{' '}
                        {selectedAppointmentDetails.reason}
                      </Typography>
                    )}
                  </Box>
                </Stack>
              </Box>
            </Box>
          )}

          {/* Record Details Divider */}
          <Divider sx={{ my: 0.5 }}>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ px: 1, textTransform: 'uppercase', letterSpacing: 0.5 }}
            >
              {t('appointments.quick_record_modal.record_details') || 'Medical Record Details'}
            </Typography>
          </Divider>

          {/* Title & Visit Date */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField
              name="title"
              label={t('appointments.quick_record_modal.title_label') || 'Record Title'}
              placeholder={
                t('appointments.quick_record_modal.title_placeholder') ||
                'e.g. Follow-up Consultation'
              }
              disabled={!watchedAppointmentId}
            />
            <RHFDate
              name="visitDate"
              control={control}
              errors={errors}
              label={t('appointments.quick_record_modal.visit_date') || 'Visit Date'}
              placeholder="YYYY-MM-DD"
              dateFormat="yyyy-MM-dd"
              disabled={!watchedAppointmentId}
            />
          </Stack>

          {/* Diagnosis */}
          <RHFTextField
            name="diagnosis"
            label={t('appointments.quick_record_modal.diagnosis') || 'Diagnosis (Optional)'}
            placeholder={
              t('appointments.quick_record_modal.diagnosis_placeholder') ||
              'Enter patient diagnosis or clinical assessment...'
            }
            multiline
            rows={2}
            disabled={!watchedAppointmentId}
          />

          {/* Clinical Notes */}
          <RHFTextField
            name="note"
            label={t('appointments.quick_record_modal.notes') || 'Clinical Notes (Optional)'}
            placeholder={
              t('appointments.quick_record_modal.notes_placeholder') ||
              'Enter clinical observations, prescription advice, or examination notes...'
            }
            multiline
            rows={3}
            disabled={!watchedAppointmentId}
          />

          {/* Attachments Notice Alert */}
          <Stack
            // severity="info"
            variant="outlined"
            icon={<Iconify icon="solar:info-circle-bold" width={22} />}
            sx={{
              borderRadius: 1,
              bgcolor: 'info.lighter',
              borderColor: 'info.light',
              width:"100%" ,
              p:1 ,
              borderRadius:0 ,
              maxWidth: '100% !important',
              '& .MuiAlert-message': {
                fontSize: '0.8125rem',
              },
            }}
          >
            <Typography variant="body2" color="text.secondary">
            {t('appointments.quick_record_modal.attachments_notice') ||
              'Note: File and image attachments are not supported in this quick modal. You can add attachments later directly from the Medical Record edit page.'}
            </Typography>
          </Stack>  
        </Stack>

        {/* Modal Action Buttons */}
        <Stack direction="row" gap={2} my={3} pt={2} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <LoadingButton
            loading={loading}
            variant="contained"
            type="submit"
            disabled={!watchedAppointmentId}
            startIcon={<Iconify icon="solar:document-add-bold" width={18} />}
            sx={{ py: 1.25, px: 2.5 }}
          >
            {t('appointments.quick_record_modal.create_btn') || 'Create Medical Record'}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

CreateMedicalRecordFromAppointmentPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  defaultAppointment: PropTypes.object,
};
