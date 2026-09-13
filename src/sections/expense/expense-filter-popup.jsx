import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import { useTranslate } from 'src/locales';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';

import { useExpenseFilterPopup } from './hooks/use-expense-filter-popup';

// ----------------------------------------------------------------------

export default function ExpenseFilterPopup(props) {
  const { handleClose, open, data, onFiltersChange, handleClearFilters } = props;
  const { t } = useTranslate();

  const {
    loading,
    methods,
    branchOptions,
    categoryOptions,
    paymentMethodOptions,
    onSubmit,
    handleClearAllClick,
  } = useExpenseFilterPopup({
    data,
    onFiltersChange,
    handleClearFilters,
    handleClose,
    open,
  });

  return (
    <PopupModal
      width="large"
      title={t('expenses.filter_popup.title') || 'Filter Expenses'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        <Typography
          onClick={handleClearAllClick}
          color="error.main"
          variant="body2"
          sx={{ cursor: 'pointer', fontWeight: 600 }}
        >
          {t('expenses.filter_popup.buttons.clear_all') || 'Clear All'}
        </Typography>
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2} mt={1}>
          {/* Branch & Category */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="branch"
              label={t('expenses.filter_popup.fields.branch.label') || 'Branch'}
              placeholder={t('expenses.filter_popup.fields.branch.placeholder') || 'Select Branch'}
              options={branchOptions}
              fullWidth
            />
            <RHFSelect
              name="category"
              label={t('expenses.filter_popup.fields.category.label') || 'Category'}
              placeholder={t('expenses.filter_popup.fields.category.placeholder') || 'Select Category'}
              options={categoryOptions}
              fullWidth
            />
          </Stack>

          {/* Payment Method */}
          <RHFSelect
            name="paymentMethod"
            label={t('expenses.filter_popup.fields.payment_method.label') || 'Payment Method'}
            placeholder={t('expenses.filter_popup.fields.payment_method.placeholder') || 'Select Method'}
            options={paymentMethodOptions}
            fullWidth
          />

          {/* Date Range */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField
              name="startDate"
              type="date"
              label={t('expenses.filter_popup.fields.start_date.label') || 'From Date'}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <RHFTextField
              name="endDate"
              type="date"
              label={t('expenses.filter_popup.fields.end_date.label') || 'To Date'}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          </Stack>
        </Stack>

        <Stack direction="row" gap={2} my={2} pt={2} justifyContent="flex-end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('expenses.filter_popup.buttons.cancel') || 'Cancel'}
          </Button>
          <LoadingButton loading={loading} variant="contained" type="submit">
            {t('expenses.filter_popup.buttons.filter') || 'Apply Filter'}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

ExpenseFilterPopup.propTypes = {
  data: PropTypes.object,
  handleClearFilters: PropTypes.func.isRequired,
  handleClose: PropTypes.func.isRequired,
  onFiltersChange: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
};
