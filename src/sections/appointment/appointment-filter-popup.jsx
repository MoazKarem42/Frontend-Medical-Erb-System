import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFDate, RHFSelect } from 'src/components/hook-form';

import { useAppointmentFilterPopup } from './hooks/use-appointment-filter-popup';

const AppointmentFilterPopup = (props) => {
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
    statusOptions,
    typeOptions,
    onSubmit,
    handleClearAllClick,
  } = useAppointmentFilterPopup({
    data,
    onFiltersChange,
    handleClearFilters,
    handleClose,
    open,
  });

  return (
    <PopupModal
      width="large"
      title={t('appointments.filter_popup.title') || 'Filter Appointments'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        <Typography
          onClick={handleClearAllClick}
          color="error.main"
          variant="body2"
          sx={{ cursor: 'pointer', fontWeight: 600 }}
        >
          {t('appointments.filter_popup.buttons.clear_all') || 'Clear All'}
        </Typography>
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2} mt={1}>
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="branch"
              label={t('appointments.filter_popup.fields.branch.label') || 'Branch'}
              placeholder={t('appointments.filter_popup.fields.branch.placeholder') || 'Select Branch'}
              options={branchOptions}
              noSearch
            />
            <RHFSelect
              name="doctor"
              label={t('appointments.filter_popup.fields.doctor.label') || 'Doctor'}
              placeholder={t('appointments.filter_popup.fields.doctor.placeholder') || 'Select Doctor'}
              options={doctorOptions}
              noSearch
            />
          </Stack>

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="patient"
              label={t('appointments.filter_popup.fields.patient.label') || 'Patient'}
              placeholder={t('appointments.filter_popup.fields.patient.placeholder') || 'Select Patient'}
              options={patientOptions}
              noSearch
            />
            <RHFDate
              name="date"
              control={control}
              errors={errors}
              label={t('appointments.filter_popup.fields.date.label') || 'Date'}
              placeholder="YYYY-MM-DD"
              dateFormat="yyyy-MM-dd"
            />
          </Stack>

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="status"
              label={t('appointments.filter_popup.fields.status.label') || 'Status'}
              placeholder={t('appointments.filter_popup.fields.status.placeholder') || 'Select Status'}
              options={statusOptions}
              noSearch
            />
            <RHFSelect
              name="type"
              label={t('appointments.filter_popup.fields.type.label') || 'Type'}
              placeholder={t('appointments.filter_popup.fields.type.placeholder') || 'Select Type'}
              options={typeOptions}
              noSearch
            />
          </Stack>
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <Button loading={loading} variant="contained" type="submit">
            {t('appointments.filter_popup.buttons.filter') || 'Apply Filter'}
          </Button>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

export default AppointmentFilterPopup;

AppointmentFilterPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
