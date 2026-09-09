import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect } from 'src/components/hook-form';
import { useTranslate } from '@/locales';
import { useBranchFilterPopup } from './hooks/use-filter';

const BranchFilterPopup = (props) => {
  const { handleClose, open, data, onFiltersChange, handleClearFilters } = props;
  const { t } = useTranslate();

  const { loading, methods, clinicOptions, onSubmit, handleClearAllClick } = useBranchFilterPopup({
    data,
    onFiltersChange,
    handleClearFilters,
    handleClose,
    open,
  });

  return (
    <PopupModal
      width="large"
      title={t('branches.filter_popup.title') || 'Filter Branches'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        <Typography
          onClick={handleClearAllClick}
          color="error.main"
          variant="body2"
          sx={{ cursor: 'pointer', fontWeight: 600 }}
        >
          {t('branches.filter_popup.buttons.clear_all') || 'Clear All'}
        </Typography>
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack flexDirection="column" spacing={2} mt={1}>
          <RHFSelect
            name="clinic"
            label={t('branches.filter_popup.fields.clinic.label') || 'Clinic'}
            placeholder={t('branches.filter_popup.fields.clinic.placeholder') || 'Select Clinic'}
            options={clinicOptions}
            noSearch
          />
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <Button loading={loading} variant="contained" type="submit">
            {t('branches.filter_popup.buttons.filter') || 'Apply Filter'}
          </Button>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

export default BranchFilterPopup;

BranchFilterPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
