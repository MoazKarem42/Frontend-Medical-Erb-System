import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFDate, RHFSelect, RHFTextField } from 'src/components/hook-form';

import Iconify from 'src/components/iconify';

import useCreateEditPrescription from './hooks/use-create-edit-prescription';
import { useParams } from 'react-router';

export default function PrescriptionCreateEditPopup({ handleClose, open, data }) {
  const { id } = useParams();
  const {
    t,
    loading,
    methods,
    control,
    errors,
    fields,
    branchOptions,
    doctorOptions,
    patientOptions,
    handleAddMedicine,
    handleRemoveMedicine,
    onSubmit,
  } = useCreateEditPrescription({
    handleClose,
    open,
    data,
    id,
  });

  return (
    <PopupModal
      width="large"
      title={
        data
          ? t('prescriptions.form.edit_prescription')
          : t('prescriptions.form.add_new_prescription')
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
                label={t('prescriptions.form.patient')}
                placeholder={t('prescriptions.form.patient_placeholder')}
                options={patientOptions}
                noSearch={false}
              />
            )}

            <RHFSelect
              name="doctor"
              label={t('prescriptions.form.doctor')}
              placeholder={t('prescriptions.form.doctor_placeholder')}
              options={doctorOptions}
              noSearch={false}
            />
          </Stack>

          {/* Branch & Prescription Date */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="branch"
              label={t('prescriptions.form.branch')}
              placeholder={t('prescriptions.form.branch_placeholder')}
              options={branchOptions}
              noSearch
            />
            <RHFDate
              name="prescriptionDate"
              control={control}
              errors={errors}
              label={t('prescriptions.form.prescription_date')}
              placeholder="YYYY-MM-DD"
              dateFormat="yyyy-MM-dd"
            />
          </Stack>

          {/* Medicines Section */}
          <Box sx={{ mt: 1 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {t('prescriptions.form.medicines')}
              </Typography>

              <Button
                size="small"
                variant="outlined"
                startIcon={<Iconify icon="line-md:plus" />}
                onClick={handleAddMedicine}
              >
                {t('prescriptions.form.add_medicine')}
              </Button>
            </Stack>

            <Stack
              spacing={1.5}
              sx={{
                maxHeight: 320,
                overflowY: 'auto',
                pr: 0.5,
                maxWidth: '100%',
                overflow: 'hidden',
              }}
            >
              {fields.map((field, index) => (
                <Card
                  key={field.id}
                  variant="outlined"
                  sx={{
                    p: 2,
                    bgcolor: 'transparent',

                    border: 'none',
                    maxWidth: '100% !important',
                    overflow: 'hidden !important',
                  }}
                >
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
                    <Box sx={{ width: 28, textAlign: 'center' }}>
                      <Typography variant="subtitle2">#{index + 1}</Typography>
                    </Box>

                    <Box sx={{ flex: 1, maxWidth: '60%' }}>
                      <RHFTextField
                        name={`medicines[${index}].medicineName`}
                        label={t('prescriptions.form.medicine_name')}
                        placeholder={t('prescriptions.form.medicine_name_placeholder')}
                      />
                    </Box>

                    <Box sx={{ width: { xs: '100%', sm: 160 } }}>
                      <RHFTextField
                        name={`medicines[${index}].timesPerDay`}
                        type="number"
                        label={t('prescriptions.form.times_per_day')}
                        InputProps={{ inputProps: { min: 1 } }}
                      />
                    </Box>

                    <IconButton
                      disabled={fields.length <= 1}
                      onClick={() => handleRemoveMedicine(index)}
                      sx={{
                        alignSelf: { xs: 'flex-end', sm: 'center' },
                        bgcolor: 'background.default',
                        cursor: 'pointer',
                        borderRadius: '3px',
                        '&:hover': {
                          bgcolor: 'background.neutral',
                        },
                      }}
                    >
                      <Iconify icon="solar:trash-bin-trash-bold" color="error.main" />
                    </IconButton>
                  </Stack>
                </Card>
              ))}
            </Stack>
          </Box>
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={3} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <LoadingButton loading={loading} variant="contained" sx={{ py: 1.25 }} type="submit">
            {data ? t('common.save_changes') : t('prescriptions.form.add_new_prescription_btn')}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

PrescriptionCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
