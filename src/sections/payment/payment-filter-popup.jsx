import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import FormProvider, { RHFDate, RHFSelect } from 'src/components/hook-form';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

import { usePaymentFilterPopup } from './hooks/use-payment-filter-popup';

export default function PaymentFilterPopup(props) {
  const { handleClose, open, data, onFiltersChange, handleClearFilters } = props;

  const {
    t,
    loading,
    methods,
    control,
    errors,
    invoiceOptions,
    patientOptions,
    paymentMethodOptions,
    onSubmit,
    handleClearAllClick,
  } = usePaymentFilterPopup({
    data,
    onFiltersChange,
    handleClearFilters,
    handleClose,
    open,
  });

  return (
    <PopupModal
      width="large"
      title={t('payments.filter_popup.title') || 'Filter Payments'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        <Typography
          onClick={handleClearAllClick}
          color="error.main"
          variant="body2"
          sx={{ cursor: 'pointer', fontWeight: 600 }}
        >
          {t('payments.filter_popup.buttons.clear_all') || 'Clear All'}
        </Typography>
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2} mt={1}>
          {/* Invoice & Patient */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="invoice"
              label={t('payments.filter_popup.fields.invoice.label') || 'Invoice'}
              placeholder={t('payments.filter_popup.fields.invoice.placeholder') || 'Select Invoice'}
              options={invoiceOptions}
              noSearch={false}
            />
            <RHFSelect
              name="patient"
              label={t('payments.filter_popup.fields.patient.label') || 'Patient'}
              placeholder={t('payments.filter_popup.fields.patient.placeholder') || 'Select Patient'}
              options={patientOptions}
              noSearch={false}
            />
          </Stack>

          {/* Payment Method */}
          <RHFSelect
            name="paymentMethod"
            label={t('payments.filter_popup.fields.payment_method.label') || 'Payment Method'}
            placeholder={t('payments.filter_popup.fields.payment_method.placeholder') || 'Select Method'}
            options={paymentMethodOptions}
            noSearch
          />

          {/* Date Range */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFDate
              name="startDate"
              control={control}
              errors={errors}
              label={t('payments.filter_popup.fields.start_date.label') || 'From Date'}
              placeholder="YYYY-MM-DD"
              dateFormat="yyyy-MM-dd"
            />
            <RHFDate
              name="endDate"
              control={control}
              errors={errors}
              label={t('payments.filter_popup.fields.end_date.label') || 'To Date'}
              placeholder="YYYY-MM-DD"
              dateFormat="yyyy-MM-dd"
            />
          </Stack>
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('payments.filter_popup.buttons.cancel') || t('common.cancel') || 'Cancel'}
          </Button>
          <LoadingButton loading={loading} variant="contained" type="submit">
            {t('payments.filter_popup.buttons.filter') || 'Apply Filter'}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

PaymentFilterPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
