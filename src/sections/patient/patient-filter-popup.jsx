import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import FormProvider, { RHFSelect } from 'src/components/hook-form';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

import { usePatientFilterPopup } from './hooks/use-patient-filter-popup';

const PatientFilterPopup = (props) => {
  const { handleClose, open, data, onFiltersChange, handleClearFilters } = props;

  const { t, loading, methods, branchOptions, onSubmit, handleClearAllClick } =
    usePatientFilterPopup({
      data,
      onFiltersChange,
      handleClearFilters,
      handleClose,
      open,
    });

  return (
    <PopupModal
      width="large"
      title={t('patients.filter_popup.title') || 'Filter Patients'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        <Typography
          onClick={handleClearAllClick}
          color="error.main"
          variant="body2"
          sx={{ cursor: 'pointer', fontWeight: 600 }}
        >
          {t('patients.filter_popup.buttons.clear_all') || 'Clear All'}
        </Typography>
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack flexDirection="column" spacing={2} mt={1}>
          <RHFSelect
            name="branch"
            label={t('patients.filter_popup.fields.branch.label') || 'Branch'}
            placeholder={t('patients.filter_popup.fields.branch.placeholder') || 'Select Branch'}
            options={branchOptions}
            noSearch
          />
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <Button loading={loading} variant="contained" type="submit">
            {t('patients.filter_popup.buttons.filter') || 'Apply Filter'}
          </Button>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

export default PatientFilterPopup;

PatientFilterPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
