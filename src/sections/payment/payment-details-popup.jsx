import dayjs from 'dayjs';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid2';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

export default function PaymentDetailsInfoPopup({ handleClose, open, data = {} }) {
  const { t } = useTranslate();

  const {
    _id,
    id,
    invoice,
    patient,
    amount = 0,
    paymentMethod = 'cash',
    paymentDate,
    notes,
    createdBy,
    createdAt,
    updatedAt,
  } = data;

  const paymentRef = id || _id ? `#${(id || _id).substring((id || _id).length - 8)}` : 'PAY';

  const patientName =
    typeof patient === 'object' && patient !== null ? patient.name : patient || '-';
  const patientPhone =
    typeof patient === 'object' && patient !== null ? patient.phone : '';
  const patientPhoto =
    typeof patient === 'object' && patient !== null ? patient.photo : null;

  const invoiceNumber =
    typeof invoice === 'object' && invoice !== null
      ? invoice.invoiceNumber
      : invoice
        ? `#${String(invoice).substring(0, 8)}`
        : '-';

  const invoiceTotal =
    typeof invoice === 'object' && invoice !== null ? invoice.total : null;
  const invoicePaid =
    typeof invoice === 'object' && invoice !== null ? invoice.paidAmount : null;
  const invoiceRemaining =
    typeof invoice === 'object' && invoice !== null ? invoice.remainingAmount : null;
  const invoiceStatus =
    typeof invoice === 'object' && invoice !== null ? invoice.status : null;

  const creatorName =
    typeof createdBy === 'object' && createdBy !== null ? createdBy.name : createdBy || null;

  const dateValue = paymentDate || createdAt;
  const formattedDate =
    dateValue && dayjs(dateValue).isValid() ? dayjs(dateValue).format('DD MMMM YYYY') : '-';

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  };

  const currency = t('common.currency') || 'EGP';
  const formatMoney = (val) => `${Number(val || 0).toLocaleString()} ${currency}`;

  const getMethodStyles = (method) => {
    switch (method) {
      case 'card':
        return { color: 'info.main', bgcolor: 'info.light' };
      case 'bank_transfer':
        return { color: 'warning.main', bgcolor: 'warning.light' };
      case 'online':
        return { color: 'primary.main', bgcolor: 'primary.light' };
      case 'cash':
      default:
        return { color: 'success.main', bgcolor: 'success.light' };
    }
  };

  return (
    <PopupModal
      width="large"
      title={t('payments.details.title') || 'Payment Details'}
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={2.5}>
        {/* Header Section */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar
              sx={{
                width: 52,
                height: 52,
                borderRadius: 1.5,
                bgcolor: 'primary.lighter',
                color: 'primary.main',
              }}
            >
              <Iconify icon="solar:card-2-bold" width={30} />
            </Avatar>
            <Box>
              <Typography variant="h6">{paymentRef}</Typography>
              <Typography variant="body2" color="text.secondary">
                {t('payments.details.payment_date')}: {formattedDate}
              </Typography>
            </Box>
          </Stack>

          <Chip
            label={t(`payments.methods.${paymentMethod}`) || paymentMethod}
            variant="soft"
            sx={{
              fontWeight: 700,
              textTransform: 'capitalize',
              ...getMethodStyles(paymentMethod),
            }}
          />
        </Stack>

        <Divider />

        {/* Invoice & Patient Info Grid */}
        <Grid container spacing={2}>
          {/* Linked Invoice Box */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                p: 2,
                height: '100%',
                bgcolor: 'background.neutral',
                borderRadius: 1.5,
                border: (theme) => `solid 1px ${theme.palette.divider}`,
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                fontWeight={600}
                textTransform="uppercase"
              >
                {t('payments.details.invoice_info') || 'Linked Invoice'}
              </Typography>

              <Box mt={1}>
                <Typography variant="subtitle2" noWrap>
                  {invoiceNumber}
                </Typography>
                {invoiceStatus && (
                  <Typography variant="caption" color="text.secondary" display="block" mt={0.5}>
                    {t('payments.details.invoice_status')}: {t(`invoices.status.${invoiceStatus}`) || invoiceStatus}
                  </Typography>
                )}
                {invoiceTotal !== null && (
                  <Stack direction="row" spacing={2} mt={1}>
                    <Typography variant="caption" color="text.secondary">
                      {t('payments.details.invoice_total')}: {formatMoney(invoiceTotal)}
                    </Typography>
                    {invoiceRemaining !== null && (
                      <Typography variant="caption" color="error.main" fontWeight={600}>
                        {t('payments.details.invoice_remaining')}: {formatMoney(invoiceRemaining)}
                      </Typography>
                    )}
                  </Stack>
                )}
              </Box>
            </Box>
          </Grid>

          {/* Patient Box */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                p: 2,
                height: '100%',
                bgcolor: 'background.neutral',
                borderRadius: 1.5,
                border: (theme) => `solid 1px ${theme.palette.divider}`,
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                fontWeight={600}
                textTransform="uppercase"
              >
                {t('payments.details.patient_info') || 'Patient Details'}
              </Typography>
              <Stack direction="row" spacing={1.5} alignItems="center" mt={1}>
                <Avatar
                  src={typeof patientPhoto === 'string' ? patientPhoto : undefined}
                  alt={patientName}
                  sx={{ width: 36, height: 36 }}
                />
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="subtitle2" noWrap>
                    {patientName}
                  </Typography>
                  {patientPhone && (
                    <Typography variant="caption" color="text.secondary" noWrap>
                      {patientPhone}
                    </Typography>
                  )}
                </Box>
              </Stack>
            </Box>
          </Grid>
        </Grid>

        {/* Payment Summary Box */}
        <Box
          sx={{
            p: 2.5,
            bgcolor: 'background.neutral',
            borderRadius: 1.5,
            border: (theme) => `solid 1px ${theme.palette.divider}`,
          }}
        >
          <Typography variant="subtitle1" fontWeight={700} mb={2}>
            {t('payments.details.payment_info') || 'Payment Summary'}
          </Typography>

          <Stack spacing={1.5}>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('payments.details.amount_paid') || 'Amount Paid'}:
              </Typography>
              <Typography variant="subtitle1" fontWeight={700} color="success.main">
                {formatMoney(amount)}
              </Typography>
            </Stack>

            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('payments.details.payment_method') || 'Payment Method'}:
              </Typography>
              <Typography variant="body2" fontWeight={600} textTransform="capitalize">
                {t(`payments.methods.${paymentMethod}`) || paymentMethod}
              </Typography>
            </Stack>

            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('payments.details.payment_date') || 'Payment Date'}:
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                {formattedDate}
              </Typography>
            </Stack>

            {creatorName && (
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">
                  {t('payments.details.created_by') || 'Recorded By'}:
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {creatorName}
                </Typography>
              </Stack>
            )}
          </Stack>
        </Box>

        {/* Notes */}
        {notes && (
          <Box>
            <Typography
              variant="caption"
              color="text.secondary"
              fontWeight={600}
              textTransform="uppercase"
            >
              {t('payments.details.notes') || 'Notes'}
            </Typography>
            <Typography
              variant="body2"
              mt={0.5}
              sx={{ p: 1.5, bgcolor: 'background.neutral', borderRadius: 1 }}
            >
              {notes}
            </Typography>
          </Box>
        )}

        {/* Timestamps */}
        <Stack direction="row" spacing={3} color="text.secondary">
          {createdAt && (
            <Typography variant="caption">
              {t('payments.details.created_at')}: {formatDate(createdAt)}
            </Typography>
          )}
          {updatedAt && (
            <Typography variant="caption">
              {t('payments.details.updated_at')}: {formatDate(updatedAt)}
            </Typography>
          )}
        </Stack>

        {/* Actions Footer */}
        <Stack direction="row" spacing={1.5} justifyContent="flex-end" sx={{ pt: 1 }}>
          <Button variant="contained" onClick={handleClose}>
            {t('payments.details.close') || t('common.close') || 'Close'}
          </Button>
        </Stack>
      </Stack>
    </PopupModal>
  );
}

PaymentDetailsInfoPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
