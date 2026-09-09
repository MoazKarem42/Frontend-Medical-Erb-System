// from mui
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { LoadingButton } from '@mui/lab';

// from components or constants
import PropTypes from 'prop-types';
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import Iconify from 'src/components/iconify';
import UploadBox from 'src/components/upload/upload-box';

// from hooks
import useClinicCreateEditPopup from './hooks/use-create-edit-clinic';

const ClinicCreateEditPopup = (props) => {
  const { handleClose, open, data } = props;

  const {
    t,
    loading,
    methods,
    logoPreview,
    handleDropLogo,
    handleRemoveLogo,
    onSubmit,
  } = useClinicCreateEditPopup({
    handleClose,
    open,
    data,
  });

  return (
    <PopupModal
      width="large"
      title={data ? t('clinics.form.edit_clinic') : t('clinics.form.add_new_clinic')}
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3}>
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField name="name" label={t('clinics.form.name')} />
            <RHFTextField name="phone" label={t('clinics.form.phone')} />
          </Stack>

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField name="email" label={t('clinics.form.email')} />
            <RHFTextField name="taxNumber" label={t('clinics.form.taxNumber')} />
          </Stack>

          <Stack spacing={1}>
            <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
              {t('clinics.form.logo')}
            </Typography>

            <Box >
              <UploadBox
                onDrop={handleDropLogo}
                accept={{ 'image/*': [] }}
                multiple={false}
                sx={{
                  width: "100%",
                  height: 300,
                  borderRadius: 1.5,
                  p: 0.5,
                  overflow: 'hidden',
                }}
                placeholder={
                  logoPreview ? (
                    <Box
                      component="img"
                      src={logoPreview}
                      alt="clinic logo preview"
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
                        {t('common.upload') || 'Upload'}
                      </Typography>
                    </Stack>
                  )
                }
              />

              {logoPreview && (
                <Button
                  color="error"
                  size="small"
                  variant="outlined"
                  onClick={handleRemoveLogo}
                  startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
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
          <LoadingButton loading={loading} variant="contained" sx={{ py: 1.25 }} type="submit">
            {data ? t('common.save_changes') : t('clinics.form.add_new_clinic_btn')}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

export default ClinicCreateEditPopup;

ClinicCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
