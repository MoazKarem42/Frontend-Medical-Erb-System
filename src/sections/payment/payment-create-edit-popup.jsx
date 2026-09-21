import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFDate, RHFSelect, RHFTextField } from 'src/components/hook-form';

import useCreateEditPayment from './hooks/use-create-edit-payment';

export default function PaymentCreateEditPopup({ handleClose, open, data }) {
  const {
    t,
    loading,
    methods,
    control,
    errors,
    invoiceOptions,
    patientOptions,
    paymentMethodOptions,
    selectedInvoice,
    onSubmit,
  } = useCreateEditPayment({
    handleClose,
    open,
    data,
  });

  const currency = t('common.currency') || 'EGP';

  return (
    <PopupModal
      width="large"
      title={
        data
          ? t('payments.form.edit_payment') || 'Edit Payment'
          : t('payments.form.add_new_payment') || 'Record New Payment'
      }
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5} sx={{ mt: 1 }}>
          {/* Invoice & Patient */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="invoice"
              label={t('payments.form.invoice') || 'Invoice'}
              placeholder={t('payments.form.invoice_placeholder') || 'Select Invoice'}
              options={invoiceOptions}
              noSearch={false}
            />
            <RHFSelect
              name="patient"
              label={t('payments.form.patient') || 'Patient'}
              placeholder={t('payments.form.patient_placeholder') || 'Select Patient'}
              options={patientOptions}
              noSearch={false}
            />
          </Stack>

          {/* Selected Invoice Financial Context Box (if an invoice is selected) */}
          {selectedInvoice && (
            <Box
              sx={{
                p: 2,
                borderRadius: 1.5,
                bgcolor: 'background.neutral',
                border: (theme) => `solid 1px ${theme.palette.divider}`,
              }}
            >
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 700 }}>
                {t('payments.form.invoice_summary.title') || 'Linked Invoice Summary'}: {selectedInvoice.invoiceNumber}
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between">
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    {t('payments.form.invoice_summary.total') || 'Total Amount'}
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {Number(selectedInvoice.total || 0).toLocaleString()} {currency}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">
                    {t('payments.form.invoice_summary.already_paid') || 'Already Paid'}
                  </Typography>
                  <Typography variant="body2" fontWeight={600} color="success.main">
                    {Number(selectedInvoice.paidAmount || 0).toLocaleString()} {currency}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="caption" color="text.secondary">
                    {t('payments.form.invoice_summary.remaining_due') || 'Remaining Balance'}
                  </Typography>
                  <Typography variant="body2" fontWeight={700} color="error.main">
                    {Number(selectedInvoice.remainingAmount || 0).toLocaleString()} {currency}
                  </Typography>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Amount & Payment Method */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField
              name="amount"
              type="number"
              label={t('payments.form.amount') || 'Payment Amount'}
              placeholder={t('payments.form.amount_placeholder') || '0.00'}
              InputProps={{ inputProps: { min: 1, step: 'any' } }}
              disabled={data}
            />
            <RHFSelect
              name="paymentMethod"
              label={t('payments.form.payment_method') || 'Payment Method'}
              placeholder={t('payments.form.payment_method_placeholder') || 'Select Method'}
              options={paymentMethodOptions}
              noSearch
            />
          </Stack>

          {/* Payment Date */}
          <RHFDate
            name="paymentDate"
            control={control}
            errors={errors}
            label={t('payments.form.payment_date') || 'Payment Date'}
            placeholder="YYYY-MM-DD"
            dateFormat="yyyy-MM-dd"
          />

          {/* Notes */}
          <RHFTextField
            name="notes"
            multiline
            rows={3}
            label={t('payments.form.notes') || 'Notes'}
            placeholder={t('payments.form.notes_placeholder') || 'Enter optional payment notes...'}
          />
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={2} justifyContent="flex-end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('payments.form.cancel') || t('common.cancel') || 'Cancel'}
          </Button>
          <LoadingButton loading={loading} variant="contained" sx={{ py: 1.25 }} type="submit">
            {data
              ? t('payments.form.update') || 'Save Changes'
              : t('payments.form.create') || 'Record Payment'}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

PaymentCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
