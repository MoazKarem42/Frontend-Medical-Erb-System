import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';

import useCreateEditInvoice from './hooks/use-create-edit-invoice';

export default function InvoiceCreateEditPopup({ handleClose, open, data }) {
  const {
    t,
    loading,
    methods,
    patientOptions,
    doctorOptions,
    branchOptions,
    serviceOptions,
    appointmentOptions,
    computedTotal,
    computedRemaining,
    onSubmit,
  } = useCreateEditInvoice({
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
          ? t('invoices.form.edit_invoice') || 'Edit Invoice'
          : t('invoices.form.add_new_invoice') || 'Add New Invoice'
      }
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5} sx={{ mt: 1 }}>
          {/* Patient & Branch */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="patient"
              label={t('invoices.form.patient') || 'Patient'}
              placeholder={t('invoices.form.patient_placeholder') || 'Select Patient'}
              options={patientOptions}
              noSearch={false}
            />
            <RHFSelect
              name="branch"
              label={t('invoices.form.branch') || 'Branch'}
              placeholder={t('invoices.form.branch_placeholder') || 'Select Branch'}
              options={branchOptions}
              noSearch
            />
          </Stack>

          {/* Service & Doctor */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="service"
              label={t('invoices.form.service') || 'Service'}
              placeholder={t('invoices.form.service_placeholder') || 'Select Service'}
              options={serviceOptions}
              noSearch={false}
            />
            <RHFSelect
              name="doctor"
              label={t('invoices.form.doctor') || 'Doctor'}
              placeholder={t('invoices.form.doctor_placeholder') || 'Select Doctor (Optional)'}
              options={doctorOptions}
              noSearch={false}
            />
          </Stack>

          {/* Appointment (Optional) */}
          <RHFSelect
            name="appointment"
            label={t('invoices.form.appointment') || 'Appointment'}
            placeholder={t('invoices.form.appointment_placeholder') || 'Select Appointment (Optional)'}
            options={appointmentOptions}
            noSearch
          />

          {/* Financial Breakdown Section */}
          <Box
            sx={{
              p: 2.5,
              borderRadius: 1.5,
              bgcolor: 'background.neutral',
              border: (theme) => `solid 1px ${theme.palette.divider}`,
            }}
          >
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700 }}>
              {t('invoices.details.financial_summary') || 'Financial Calculation'}
            </Typography>

            <Stack spacing={2}>
              <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
                <RHFTextField
                  name="price"
                  type="number"
                  label={t('invoices.form.price') || 'Price'}
                  placeholder={t('invoices.form.price_placeholder') || '0.00'}
                  InputProps={{ inputProps: { min: 0, step: 'any' } }}
                />
                <RHFTextField
                  name="discount"
                  type="number"
                  label={t('invoices.form.discount') || 'Discount'}
                  placeholder={t('invoices.form.discount_placeholder') || '0.00'}
                  InputProps={{ inputProps: { min: 0, step: 'any' } }}
                />
              </Stack>

              {/* Live Net Total Display */}
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 1,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  bgcolor: 'background.paper',
                  border: (theme) => `1px dashed ${theme.palette.divider}`,
                }}
              >
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  {t('invoices.form.total') || 'Total Amount'}:
                </Typography>
                <Typography variant="subtitle1" color="primary.main" fontWeight={700}>
                  {Number(computedTotal).toLocaleString()} {currency}
                </Typography>
              </Box>

              <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }} alignItems="center">
                {/* <Box sx={{ flex: 1, width: '100%' }}>
                  <RHFTextField
                    name="paidAmount"
                    type="number"
                    label={t('invoices.form.paid_amount') || 'Paid Amount'}
                    placeholder={t('invoices.form.paid_amount_placeholder') || '0.00'}
                    InputProps={{ inputProps: { min: 0, step: 'any' } }}
                  />
                </Box> */}

                {/* <Box
                  sx={{
                    flex: 1,
                    width: '100%',
                    p: 1.5,
                    borderRadius: 1,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    bgcolor: 'background.paper',
                    border: (theme) => `1px dashed ${theme.palette.divider}`,
                  }}
                >
                  <Typography variant="body2" color="text.secondary" fontWeight={600}>
                    {t('invoices.form.remaining_amount') || 'Remaining Balance'}:
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    fontWeight={700}
                    color={computedRemaining > 0 ? 'error.main' : 'success.main'}
                  >
                    {Number(computedRemaining).toLocaleString()} {currency}
                  </Typography>
                </Box> */}
              </Stack>
            </Stack>
          </Box>

          {/* Notes */}
          <RHFTextField
            name="notes"
            multiline
            rows={3}
            label={t('invoices.form.notes') || 'Notes'}
            placeholder={t('invoices.form.notes_placeholder') || 'Enter optional invoice notes...'}
          />
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={2} justifyContent="flex-end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('invoices.form.cancel') || t('common.cancel') || 'Cancel'}
          </Button>
          <LoadingButton loading={loading} variant="contained" sx={{ py: 1.25 }} type="submit">
            {data
              ? t('invoices.form.update') || 'Save Changes'
              : t('invoices.form.create') || 'Create Invoice'}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

InvoiceCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};