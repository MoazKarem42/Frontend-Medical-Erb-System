import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import CircularProgress from '@mui/material/CircularProgress';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import UploadBox from 'src/components/upload/upload-box';
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';

import useCreateEditExpense from './hooks/use-create-edit-expense';

// ----------------------------------------------------------------------

export default function ExpenseCreateEditPopup({ handleClose, data, open }) {
  const { t } = useTranslate();

  const {
    methods,
    loading,
    branchOptions,
    categoryOptions,
    paymentMethodOptions,
    receiptImagePreview,
    receiptProgress,
    isReceiptUploading,
    handleDropReceiptImage,
    handleRemoveReceiptImage,
    onSubmit,
  } = useCreateEditExpense({
    handleClose,
    data,
    open,
  });

  const titleText = data
    ? t('expenses.form.edit_expense') || 'Edit Expense'
    : t('expenses.form.add_new_expense') || 'Add New Expense';

  return (
    <PopupModal open={open} handleClose={handleClose} title={titleText} width="large">
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5} sx={{ p: 1 }}>
          {/* Row 1: Branch & Title */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="branch"
              label={t('expenses.form.branch') || 'Branch'}
              placeholder={t('expenses.form.branch_placeholder') || 'Select Branch'}
              options={branchOptions}
              fullWidth
            />

            <RHFTextField
              name="title"
              label={t('expenses.form.title') || 'Title'}
              placeholder={t('expenses.form.title_placeholder') || 'e.g. Clinic Rent, Electricity...'}
              fullWidth
            />
          </Stack>

          {/* Row 2: Amount & Category */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField
              name="amount"
              label={t('expenses.form.amount') || 'Amount'}
              placeholder="0.00"
              type="number"
              inputProps={{ min: 0.01, step: 'any' }}
              fullWidth
            />

            <RHFSelect
              name="category"
              label={t('expenses.form.category') || 'Category'}
              placeholder={t('expenses.form.category_placeholder') || 'Select Category'}
              options={categoryOptions}
              fullWidth
            />
          </Stack>

          {/* Row 3: Date & Payment Method */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField
              name="date"
              type="date"
              label={t('expenses.form.date') || 'Expense Date'}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />

            <RHFSelect
              name="paymentMethod"
              label={t('expenses.form.payment_method') || 'Payment Method'}
              placeholder={t('expenses.form.payment_method_placeholder') || 'Select Payment Method'}
              options={paymentMethodOptions}
              fullWidth
            />
          </Stack>

          {/* Row 4: Receipt Number */}
          <RHFTextField
            name="receiptNumber"
            label={t('expenses.form.receipt_number') || 'Receipt Number'}
            placeholder={t('expenses.form.receipt_number_placeholder') || 'e.g. REC-10293'}
            fullWidth
          />

          {/* Row 5: Description */}
          <RHFTextField
            name="description"
            label={t('expenses.form.description') || 'Description / Notes'}
            placeholder={t('expenses.form.description_placeholder') || 'Enter additional details...'}
            multiline
            rows={3}
            fullWidth
          />

          {/* Row 6: Receipt Image Upload */}
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
              {t('expenses.form.receipt_image') || 'Receipt Image'}
            </Typography>

            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                position: 'relative',
              }}
            >
              <Box sx={{ width: '100%', position: 'relative' }}>
                <UploadBox
                  onDrop={handleDropReceiptImage}
                  accept={{ 'image/*': [] }}
                  multiple={false}
                  disabled={isReceiptUploading}
                  sx={{
                    width: '100%',
                    height: 180,
                    borderRadius: 1.5,
                    p: 0.5,
                    overflow: 'hidden',
                    cursor: isReceiptUploading ? 'default' : 'pointer',
                  }}
                  placeholder={
                    receiptImagePreview ? (
                      <Box
                        component="img"
                        src={receiptImagePreview}
                        alt="receipt preview"
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          borderRadius: 1,
                        }}
                      />
                    ) : (
                      <Stack alignItems="center" justifyContent="center" spacing={0.5}>
                        <Iconify icon="eva:cloud-upload-fill" width={36} sx={{ color: 'text.secondary' }} />
                        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                          {t('expenses.form.receipt_image_placeholder') || 'Drop receipt image here, or browse'}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                          {t('expenses.form.receipt_image_hint') || 'Allowed *.jpeg, *.jpg, *.png, *.webp'}
                        </Typography>
                      </Stack>
                    )
                  }
                />

                {isReceiptUploading && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      borderRadius: 1.5,
                      bgcolor: 'rgba(0, 0, 0, 0.45)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 1,
                      zIndex: 2,
                      p: 2,
                    }}
                  >
                    <CircularProgress size={32} sx={{ color: 'white' }} />
                    <Typography variant="caption" sx={{ color: 'white', fontWeight: 600 }}>
                      {receiptProgress > 0 ? `${receiptProgress}%` : t('common.uploading') || 'Uploading...'}
                    </Typography>
                  </Box>
                )}
              </Box>

              {receiptImagePreview && !isReceiptUploading && (
                <Button
                  color="error"
                  size="small"
                  variant="outlined"
                  onClick={handleRemoveReceiptImage}
                  startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
                  sx={{ mt: 1.5 }}
                >
                  {t('expenses.form.remove_image') || 'Remove Receipt'}
                </Button>
              )}
            </Box>
          </Box>
        </Stack>

        <Stack direction="row" gap={2} my={2} pt={2} justifyContent="flex-end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('expenses.form.cancel') || 'Cancel'}
          </Button>
          <LoadingButton
            loading={loading}
            disabled={isReceiptUploading}
            variant="contained"
            type="submit"
          >
            {data
              ? t('expenses.form.update') || 'Save Changes'
              : t('expenses.form.create') || 'Create Expense'}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

ExpenseCreateEditPopup.propTypes = {
  data: PropTypes.object,
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
};
