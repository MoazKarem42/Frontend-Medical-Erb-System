import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';

import { useDoctorFilterPopup } from './hooks/use-doctor-filter-popup';

const DoctorFilterPopup = (props) => {
  const { handleClose, open, data, onFiltersChange, handleClearFilters } = props;

  const { t, loading, methods, branchOptions, statusOptions, onSubmit, handleClearAllClick } =
    useDoctorFilterPopup({
      data,
      onFiltersChange,
      handleClearFilters,
      handleClose,
      open,
    });

  return (
    <PopupModal
      width="large"
      title={t('doctors.filter_popup.title') || 'Filter Doctors'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        <Typography
          onClick={handleClearAllClick}
          color="error.main"
          variant="body2"
          sx={{ cursor: 'pointer', fontWeight: 600 }}
        >
          {t('doctors.filter_popup.buttons.clear_all') || 'Clear All'}
        </Typography>
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack flexDirection="column" spacing={2} mt={1}>
          <RHFSelect
            name="branch"
            label={t('doctors.filter_popup.fields.branch.label') || 'Branch'}
            placeholder={t('doctors.filter_popup.fields.branch.placeholder') || 'Select Branch'}
            options={branchOptions}
            noSearch
          />

          <RHFTextField
            name="specialty"
            label={t('doctors.filter_popup.fields.specialty.label') || 'Specialty'}
            placeholder={t('doctors.filter_popup.fields.specialty.placeholder') || 'Enter Specialty'}
          />

          <RHFSelect
            name="isActive"
            label={t('doctors.filter_popup.fields.status.label') || 'Status'}
            placeholder={t('doctors.filter_popup.fields.status.placeholder') || 'Select Status'}
            options={statusOptions}
            noSearch
          />
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <Button loading={loading} variant="contained" type="submit">
            {t('doctors.filter_popup.buttons.filter') || 'Apply Filter'}
          </Button>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

export default DoctorFilterPopup;

DoctorFilterPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
