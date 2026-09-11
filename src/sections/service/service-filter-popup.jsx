import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import LoadingButton from '@mui/lab/LoadingButton';

import FormProvider, { RHFSelect } from 'src/components/hook-form';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

import { useServiceFilterPopup } from './hooks/use-service-filter-popup';

export default function ServiceFilterPopup(props) {
  const { handleClose, open, data, onFiltersChange, handleClearFilters } = props;

  const {
    t,
    loading,
    methods,
    branchOptions,
    categoryOptions,
    onSubmit,
    handleClearAllClick,
  } = useServiceFilterPopup({
    data,
    onFiltersChange,
    handleClearFilters,
    handleClose,
    open,
  });

  return (
    <PopupModal
      width="medium"
      title={t('services.filter_popup.title') || 'Filter Services'}
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5} sx={{ pt: 1 }}>
          {/* Branch Filter */}
          <RHFSelect
            name="branch"
            label={t('services.filter_popup.fields.branch.label') || 'Branch'}
            placeholder={
              t('services.filter_popup.fields.branch.placeholder') || 'Select Branch'
            }
            options={branchOptions}
          />

          {/* Category Filter */}
          <RHFSelect
            name="category"
            label={t('services.filter_popup.fields.category.label') || 'Category'}
            placeholder={
              t('services.filter_popup.fields.category.placeholder') || 'Select Category'
            }
            options={categoryOptions}
          />

          {/* Action Buttons */}
          <Stack direction="row" spacing={1.5} justifyContent="space-between" sx={{ pt: 1 }}>
            <Button variant="outlined" color="error" onClick={handleClearAllClick}>
              {t('services.filter_popup.buttons.clear_all') || 'Clear All'}
            </Button>

            <Stack direction="row" spacing={1.5}>
              <Button variant="outlined" color="inherit" onClick={handleClose}>
                {t('services.filter_popup.buttons.cancel') || 'Cancel'}
              </Button>

              <LoadingButton type="submit" variant="contained" loading={loading}>
                {t('services.filter_popup.buttons.filter') || 'Apply Filter'}
              </LoadingButton>
            </Stack>
          </Stack>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

ServiceFilterPopup.propTypes = {
  data: PropTypes.object,
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
