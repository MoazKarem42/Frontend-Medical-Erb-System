import PropTypes from 'prop-types';

// from mui
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { LoadingButton } from '@mui/lab';

// from components
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import Iconify from 'src/components/iconify';
import UploadBox from 'src/components/upload/upload-box';

// from hooks
import { usePermission } from 'src/hooks/use-permission';

// ----------------------------------------------------------------------

export default function ClinicInformationTab({ settings }) {
  const { haveAccess } = usePermission('clinics');
  const canEdit = haveAccess('editSettings') || haveAccess('edit');

  const {
    t,
    methods,
    loading,
    logoPreview,
    handleDropLogo,
    handleRemoveLogo,
    onSubmit,
  } = settings;

  return (
    <Card sx={{ p: { xs: 2.5, md: 4 } }}>
      <Typography variant="h6" sx={{ mb: 1 }}>
        {t('clinics.settings.tabs.clinic_info') || 'Clinic Information'}
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
        {t('clinics.settings.subtitle') || 'Manage and update your clinic details'}
      </Typography>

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

            <Box>
              <UploadBox
                disabled={!canEdit}
                onDrop={canEdit ? handleDropLogo : undefined}
                accept={{ 'image/*': [] }}
                multiple={false}
                sx={{
                  width: '100%',
                  height: 260,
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
                        objectFit: 'contain',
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

              {canEdit && logoPreview && (
                <Button
                  color="error"
                  size="small"
                  variant="outlined"
                  onClick={handleRemoveLogo}
                  startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
                  sx={{ mt: 1.5 }}
                >
                  {t('common.delete') || 'Remove'}
                </Button>
              )}
            </Box>
          </Stack>
        </Stack>

        {canEdit && (
          <Stack direction="row" justifyContent="flex-end" sx={{ mt: 4 }}>
            <LoadingButton loading={loading} variant="contained" size="large" type="submit">
              {t('common.save_changes') || 'Save Changes'}
            </LoadingButton>
          </Stack>
        )}
      </FormProvider>
    </Card>
  );
}

ClinicInformationTab.propTypes = {
  settings: PropTypes.shape({
    t: PropTypes.func.isRequired,
    loading: PropTypes.bool.isRequired,
    methods: PropTypes.object.isRequired,
    logoPreview: PropTypes.string,
    handleDropLogo: PropTypes.func.isRequired,
    handleRemoveLogo: PropTypes.func.isRequired,
    onSubmit: PropTypes.func.isRequired,
  }).isRequired,
};
