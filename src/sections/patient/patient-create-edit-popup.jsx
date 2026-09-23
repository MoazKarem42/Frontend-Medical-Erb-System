import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import CircularProgress from '@mui/material/CircularProgress';

import Iconify from 'src/components/iconify';
import UploadBox from 'src/components/upload/upload-box';
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, {
  RHFDate,
  RHFSelect,
  RHFTextField,
} from 'src/components/hook-form';

import usePatientCreateEditPopup from './hooks/use-create-edit-patient';

const PatientCreateEditPopup = (props) => {
  const { handleClose, open, data } = props;

  const {
    t,
    loading,
    methods,
    control,
    errors,
    branchOptions,
    genderOptions,
    maritalStatusOptions,
    photoPreview,
    photoProgress,
    isPhotoUploading,
    handleDropPhoto,
    handleRemovePhoto,
    onSubmit,
  } = usePatientCreateEditPopup({
    handleClose,
    open,
    data,
  });

  return (
    <PopupModal
      width="large"
      title={data ? t('patients.form.edit_patient') : t('patients.form.add_new_patient')}
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5}>
          {/* Branch & Name */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="branch"
              label={t('patients.form.branch')}
              placeholder={t('patients.form.branch_placeholder')}
              options={branchOptions}
              noSearch
            />
            <RHFTextField name="name" label={t('patients.form.name')} />
          </Stack>

          {/* Contact info: Phone & Email */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField name="phone" label={t('patients.form.phone')} />
            <RHFTextField name="email" label={t('patients.form.email')} />
          </Stack>

          {/* Gender & Marital Status */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="gender"
              label={t('patients.form.gender')}
              placeholder={t('patients.form.gender_placeholder')}
              options={genderOptions}
              noSearch
            />
            <RHFSelect
              name="maritalStatus"
              label={t('patients.form.marital_status')}
              placeholder={t('patients.form.marital_status_placeholder')}
              options={maritalStatusOptions}
              noSearch
            />
          </Stack>

          {/* Date of Birth & National ID */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFDate
              name="dateOfBirth"
              control={control}
              errors={errors}
              label={t('patients.form.date_of_birth')}
              placeholder="YYYY-MM-DD"
              dateFormat="yyyy-MM-dd"
            />
            <RHFTextField name="nationalId" label={t('patients.form.national_id')} />
          </Stack>

          {/* Address */}
          <RHFTextField name="address" label={t('patients.form.address')} />

          {/* Notes */}
          <RHFTextField name="notes" label={t('patients.form.notes')} multiline rows={2} />

          {/* Photo Upload */}
          <Stack spacing={1}>
            <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
              {t('patients.form.photo')}
            </Typography>

            <Box sx={{ position: 'relative' }}>
              <UploadBox
                onDrop={handleDropPhoto}
                accept={{ 'image/*': [] }}
                multiple={false}
                disabled={isPhotoUploading}
                sx={{
                  width: '100%',
                  height: 180,
                  borderRadius: 1.5,
                  p: 0.5,
                  overflow: 'hidden',
                  position: 'relative',
                }}
                placeholder={
                  photoPreview ? (
                    <Box
                      component="img"
                      src={photoPreview}
                      alt="patient photo preview"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: 1,
                      }}
                    />
                  ) : (
                    <Stack alignItems="center" justifyContent="center" spacing={0.5}>
                      <Iconify icon="eva:cloud-upload-fill" width={28} />
                      <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: 11 }}>
                        {t('common.upload') || 'Upload Photo'}
                      </Typography>
                    </Stack>
                  )
                }
              />

              {isPhotoUploading && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 180,
                    borderRadius: 1.5,
                    bgcolor: 'rgba(0, 0, 0, 0.45)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1,
                    zIndex: 2,
                    p: 2,
                  }}
                >
                  <CircularProgress size={32} sx={{ color: 'white' }} />
                  <Typography variant="caption" sx={{ color: 'white', fontWeight: 600 }}>
                    {photoProgress > 0 ? `${photoProgress}%` : t('common.uploading') || 'Uploading...'}
                  </Typography>
                </Box>
              )}

              {photoPreview && !isPhotoUploading && (
                <Button
                  color="error"
                  size="small"
                  variant="outlined"
                  onClick={handleRemovePhoto}
                  startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
                  sx={{ mt: 1 }}
                >
                  {t('common.delete') || 'Remove'}
                </Button>
              )}
            </Box>
          </Stack>
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <LoadingButton
            loading={loading}
            disabled={isPhotoUploading}
            variant="contained"
            sx={{ py: 1.25 }}
            type="submit"
          >
            {data ? t('common.save_changes') : t('patients.form.add_new_patient_btn')}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

PatientCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};

export default PatientCreateEditPopup;
