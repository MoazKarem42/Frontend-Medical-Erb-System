import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFDate, RHFSelect } from 'src/components/hook-form';

import { usePrescriptionFilterPopup } from './hooks/use-prescription-filter-popup';

export default function PrescriptionFilterPopup(props) {
  const { handleClose, open, data, onFiltersChange, handleClearFilters } = props;

  const {
    t,
    loading,
    methods,
    control,
    errors,
    branchOptions,
    doctorOptions,
    patientOptions,
    onSubmit,
    handleClearAllClick,
  } = usePrescriptionFilterPopup({
    data,
    onFiltersChange,
    handleClearFilters,
    handleClose,
    open,
  });

  return (
    <PopupModal
      width="large"
      title={t('prescriptions.filter_popup.title') || 'Filter Prescriptions'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        <Typography
          onClick={handleClearAllClick}
          color="error.main"
          variant="body2"
          sx={{ cursor: 'pointer', fontWeight: 600 }}
        >
          {t('prescriptions.filter_popup.buttons.clear_all') || 'Clear All'}
        </Typography>
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2} mt={1}>
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="branch"
              label={t('prescriptions.filter_popup.fields.branch.label') || 'Branch'}
              placeholder={t('prescriptions.filter_popup.fields.branch.placeholder') || 'Select Branch'}
              options={branchOptions}
              noSearch
            />
            <RHFSelect
              name="doctor"
              label={t('prescriptions.filter_popup.fields.doctor.label') || 'Doctor'}
              placeholder={t('prescriptions.filter_popup.fields.doctor.placeholder') || 'Select Doctor'}
              options={doctorOptions}
              noSearch
            />
          </Stack>

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="patient"
              label={t('prescriptions.filter_popup.fields.patient.label') || 'Patient'}
              placeholder={t('prescriptions.filter_popup.fields.patient.placeholder') || 'Select Patient'}
              options={patientOptions}
              noSearch
            />
            <RHFDate
              name="date"
              control={control}
              errors={errors}
              label={t('prescriptions.filter_popup.fields.date.label') || 'Prescription Date'}
              placeholder="YYYY-MM-DD"
              dateFormat="yyyy-MM-dd"
            />
          </Stack>
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <Button loading={loading} variant="contained" type="submit">
            {t('prescriptions.filter_popup.buttons.filter') || 'Apply Filter'}
          </Button>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

PrescriptionFilterPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
