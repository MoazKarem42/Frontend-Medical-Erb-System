import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFDate, RHFSelect } from 'src/components/hook-form';

import { useMedicalRecordFilterPopup } from './hooks/use-medical-record-filter-popup';

export default function MedicalRecordFilterPopup(props) {
  const { handleClose, open, data, onFiltersChange, handleClearFilters } = props;

  const {
    t,
    loading,
    methods,
    control,
    errors,
    clinicOptions,
    branchOptions,
    doctorOptions,
    patientOptions,
    isPrintedOptions,
    scopeOptions,
    onSubmit,
    handleClearAllClick,
  } = useMedicalRecordFilterPopup({
    data,
    onFiltersChange,
    handleClearFilters,
    handleClose,
    open,
  });

  return (
    <PopupModal
      width="large"
      title={t('medical_records.filter_popup.title') || 'Filter Medical Records'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        <Typography
          onClick={handleClearAllClick}
          color="error.main"
          variant="body2"
          sx={{ cursor: 'pointer', fontWeight: 600 }}
        >
          {t('medical_records.filter_popup.buttons.clear_all') || 'Clear All'}
        </Typography>
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2} mt={1}>
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="clinic"
              label={t('medical_records.filter_popup.fields.clinic.label') || 'Clinic'}
              placeholder={t('medical_records.filter_popup.fields.clinic.placeholder') || 'Select Clinic'}
              options={clinicOptions}
              noSearch
            />
            <RHFSelect
              name="branch"
              label={t('medical_records.filter_popup.fields.branch.label') || 'Branch'}
              placeholder={t('medical_records.filter_popup.fields.branch.placeholder') || 'Select Branch'}
              options={branchOptions}
              noSearch
            />
          </Stack>

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="patient"
              label={t('medical_records.filter_popup.fields.patient.label') || 'Patient'}
              placeholder={t('medical_records.filter_popup.fields.patient.placeholder') || 'Select Patient'}
              options={patientOptions}
              noSearch
            />
            <RHFSelect
              name="doctor"
              label={t('medical_records.filter_popup.fields.doctor.label') || 'Doctor'}
              placeholder={t('medical_records.filter_popup.fields.doctor.placeholder') || 'Select Doctor'}
              options={doctorOptions}
              noSearch
            />
          </Stack>

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFDate
              name="date"
              control={control}
              errors={errors}
              label={t('medical_records.filter_popup.fields.date.label') || 'Visit Date'}
              placeholder="YYYY-MM-DD"
              dateFormat="yyyy-MM-dd"
            />
            <RHFSelect
              name="isPrinted"
              label={t('medical_records.filter_popup.fields.is_printed.label') || 'Print Status'}
              options={isPrintedOptions}
              noSearch
            />
          </Stack>

          <RHFSelect
            name="scope"
            label={t('medical_records.filter_popup.fields.scope.label') || 'Record Status'}
            options={scopeOptions}
            noSearch
          />
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <Button loading={loading} variant="contained" type="submit">
            {t('medical_records.filter_popup.buttons.filter') || 'Apply Filter'}
          </Button>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

MedicalRecordFilterPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
