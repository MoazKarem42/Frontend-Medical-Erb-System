import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';

import LinearProgress from '@mui/material/LinearProgress';

import { fData } from 'src/utils/format-number';
import Iconify from 'src/components/iconify';
import { Upload } from 'src/components/upload';
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, {
  RHFDate,
  RHFSelect,
  RHFCheckbox,
  RHFTextField,
} from 'src/components/hook-form';

import useCreateEditMedicalRecord from './hooks/use-create-edit-medical-record';
import { useParams } from 'react-router';

export default function MedicalRecordCreateEditPopup({
  handleClose,
  open,
  data,
  onDeleteAttachmentConfirm,
}) {
  const { id } = useParams();

  const {
    t,
    loading,
    methods,
    control,
    errors,
    attachments,
    isUploading,
    existingAttachments,
    branchOptions,
    doctorOptions,
    patientOptions,
    appointmentOptions,
    handleDrop,
    handleRemoveFile,
    handleRemoveAllFiles,
    handleRetry,
    handleDeleteExistingAttachment,
    onSubmit,
  } = useCreateEditMedicalRecord({
    handleClose,
    open,
    data,
    onDeleteAttachmentConfirm,
    id,
  });

  return (
    <PopupModal
      width="large"
      title={
        data ? t('medical_records.form.edit_record') : t('medical_records.form.add_new_record')
      }
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5}>
          {/* Patient & Doctor */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            {!id && (
              <RHFSelect
                name="patient"
                label={t('medical_records.form.patient')}
                placeholder={t('medical_records.form.patient_placeholder')}
                options={patientOptions}
                noSearch={false}
              />
            )}

            <RHFSelect
              name="doctor"
              label={t('medical_records.form.doctor')}
              placeholder={t('medical_records.form.doctor_placeholder')}
              options={doctorOptions}
              noSearch={false}
            />
          </Stack>

          {/* Branch */}
          <RHFSelect
            name="branch"
            label={t('medical_records.form.branch')}
            placeholder={t('medical_records.form.branch_placeholder')}
            options={branchOptions}
            noSearch
          />

          {/* Title & Visit Date */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField
              name="title"
              label={t('medical_records.form.title')}
              placeholder={t('medical_records.form.title_placeholder')}
            />
            <RHFDate
              name="visitDate"
              control={control}
              errors={errors}
              label={t('medical_records.form.visit_date')}
              placeholder="YYYY-MM-DD"
              dateFormat="yyyy-MM-dd"
            />
          </Stack>

          {/* Associated Appointment */}
          {appointmentOptions.length > 0 && (
            <RHFSelect
              name="appointment"
              label={t('medical_records.form.appointment')}
              placeholder={t('medical_records.form.appointment_placeholder')}
              options={appointmentOptions}
              noSearch
            />
          )}

          {/* Diagnosis */}
          <RHFTextField
            name="diagnosis"
            label={t('medical_records.form.diagnosis')}
            placeholder={t('medical_records.form.diagnosis_placeholder')}
            multiline
            rows={2}
          />

          {/* Clinical Notes */}
          <RHFTextField
            name="note"
            label={t('medical_records.form.note')}
            placeholder={t('medical_records.form.note_placeholder')}
            multiline
            rows={3}
          />

          {/* Mark as Printed */}
          <Box>
            <RHFCheckbox name="isPrinted" label={t('medical_records.form.is_printed')} />
          </Box>

          {/* Existing Attachments list (if editing) */}
          {existingAttachments.length > 0 && (
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                {t('medical_records.form.existing_attachments')} ({existingAttachments.length})
              </Typography>
              <Stack spacing={1}>
                {existingAttachments.map((att) => (
                  <Card
                    key={att._id || att.id}
                    variant="outlined"
                    sx={{
                      p: 1.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      bgcolor: 'background.neutral',
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1.5}
                      alignItems="center"
                      sx={{ minWidth: 0, flex: 1 }}
                    >
                      <Iconify
                        icon={
                          att.fileType?.includes('pdf') || String(att.url).endsWith('.pdf')
                            ? 'solar:document-bold'
                            : 'solar:gallery-bold'
                        }
                        width={24}
                        color="primary.main"
                      />
                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Typography variant="subtitle2" noWrap>
                          {att.fileName || att.name || 'Attachment'}
                        </Typography>
                        {att.url && (
                          <Typography
                            component="a"
                            href={att.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="caption"
                            color="info.main"
                            sx={{ textDecoration: 'underline', display: 'block' }}
                          >
                            {t('medical_records.details.download_file')}
                          </Typography>
                        )}
                      </Box>
                    </Stack>

                    <IconButton
                      color="error"
                      size="small"
                      onClick={() => handleDeleteExistingAttachment(att)}
                      title={t('medical_records.details.delete_attachment')}
                    >
                      <Iconify icon="solar:trash-bin-trash-bold" width={18} />
                    </IconButton>
                  </Card>
                ))}
              </Stack>
            </Box>
          )}

          {/* New Attachments Dropzone */}
          <Box sx={{ mt: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
              {t('medical_records.form.attachments')}
            </Typography>

            <Upload
              multiple
              onDrop={handleDrop}
              helperText={
                <Typography
                  variant="caption"
                  sx={{
                    mt: 1,
                    display: 'block',
                    textAlign: 'center',
                    color: 'text.secondary',
                  }}
                >
                  {t('medical_records.form.max_attachments_warning')}
                </Typography>
              }
            />

            {/* Uploading & Uploaded Attachments with Progress Tracking */}
            {attachments.length > 0 && (
              <Stack spacing={1} sx={{ mt: 2 }}>
                {attachments.map((att) => {
                  const isPdf =
                    att.type?.includes('pdf') || att.name?.toLowerCase().endsWith('.pdf');

                  return (
                    <Card
                      key={att.id}
                      variant="outlined"
                      sx={{
                        p: 1.5,
                        bgcolor: 'background.paper',
                        borderColor: att.status === 'error' ? 'error.light' : 'divider',
                      }}
                    >
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Iconify
                          icon={isPdf ? 'solar:document-bold' : 'solar:gallery-bold'}
                          width={28}
                          color={
                            att.status === 'error'
                              ? 'error.main'
                              : att.status === 'success'
                              ? 'success.main'
                              : 'primary.main'
                          }
                        />

                        <Box sx={{ minWidth: 0, flex: 1 }}>
                          <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            spacing={1}
                          >
                            <Typography variant="subtitle2" noWrap sx={{ maxWidth: '70%' }}>
                              {att.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {fData(att.size)}
                            </Typography>
                          </Stack>

                          {/* Progress bar when uploading */}
                          {att.status === 'uploading' && (
                            <Box sx={{ mt: 0.75 }}>
                              <LinearProgress
                                variant="determinate"
                                value={att.progress}
                                color="primary"
                                sx={{ height: 6, borderRadius: 1 }}
                              />
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: 'block', mt: 0.25 }}
                              >
                                {att.progress}% {t('common.uploading') || 'uploading...'}
                              </Typography>
                            </Box>
                          )}

                          {/* Upload completed successfully */}
                          {att.status === 'success' && (
                            <Stack
                              direction="row"
                              spacing={0.5}
                              alignItems="center"
                              sx={{ mt: 0.25 }}
                            >
                              <Iconify
                                icon="eva:checkmark-circle-2-fill"
                                width={14}
                                color="success.main"
                              />
                              <Typography variant="caption" color="success.main" fontWeight={600}>
                                {t('common.uploaded') || 'Uploaded successfully'}
                              </Typography>
                            </Stack>
                          )}

                          {/* Upload failed with retry */}
                          {att.status === 'error' && (
                            <Stack
                              direction="row"
                              spacing={1}
                              alignItems="center"
                              sx={{ mt: 0.25 }}
                            >
                              <Typography variant="caption" color="error.main">
                                {att.error || 'Upload failed'}
                              </Typography>
                              <Button
                                size="small"
                                color="primary"
                                onClick={() => handleRetry(att.id)}
                                sx={{ height: 20, minWidth: 40, p: 0, fontSize: 11 }}
                              >
                                {t('common.retry') || 'Retry'}
                              </Button>
                            </Stack>
                          )}
                        </Box>

                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleRemoveFile(att.id)}
                        >
                          <Iconify icon="solar:trash-bin-trash-bold" width={18} />
                        </IconButton>
                      </Stack>
                    </Card>
                  );
                })}
              </Stack>
            )}
          </Box>
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={3} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <LoadingButton
            loading={loading}
            disabled={isUploading}
            variant="contained"
            sx={{ py: 1.25 }}
            type="submit"
          >
            {data ? t('common.save_changes') : t('medical_records.form.add_new_record_btn')}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

MedicalRecordCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onDeleteAttachmentConfirm: PropTypes.func,
};
