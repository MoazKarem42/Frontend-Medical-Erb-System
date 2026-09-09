import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Components
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect } from 'src/components/hook-form';

// Hooks
import { useTranslate } from '@/locales';
import { useClinicFilterPopup } from './hooks/use-filter';

const STATUS_OPTIONS = [
  { value: 'true', label: 'Active' },
  { value: 'false', label: 'Deactivated' },
];

const ClinicFilterPopup = (props) => {
  const { handleClose, open, data, onFiltersChange, handleClearFilters } = props;
  const { t } = useTranslate();

  const { loading, methods, onSubmit, handleClearAllClick } = useClinicFilterPopup({
    data,
    onFiltersChange,
    handleClearFilters,
    handleClose,
  });

  return (
    <PopupModal
      width="large"
      title={t('clinics.filter_popup.title') || 'Filter Clinics'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        <Typography
          onClick={handleClearAllClick}
          color="error.main"
          variant="body2"
          sx={{ cursor: 'pointer', fontWeight: 600 }}
        >
          {t('clinics.filter_popup.buttons.clear_all') || 'Clear All'}
        </Typography>
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack flexDirection="column" spacing={2} mt={1}>
          <RHFSelect
            name="isActive"
            label={t('clinics.filter_popup.fields.status.label') || 'Status'}
            placeholder={t('clinics.filter_popup.fields.status.placeholder') || 'Select Status'}
            options={STATUS_OPTIONS}
            noSearch
          />
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <Button loading={loading} variant="contained" type="submit">
            {t('clinics.filter_popup.buttons.filter') || 'Apply Filter'}
          </Button>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

export default ClinicFilterPopup;

ClinicFilterPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
