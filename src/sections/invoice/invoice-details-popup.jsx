import dayjs from 'dayjs';
import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';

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

export default function InvoiceDetailsInfoPopup({ handleClose, open, data = {} }) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();

  const {
    _id,
    id,
    invoiceNumber,
    patient,
    doctor,
    branch,
    appointment,
    service,
    price = 0,
    discount = 0,
    total = 0,
    paidAmount = 0,
    remainingAmount = 0,
    status = 'unpaid',
    notes,
    issueDate,
    createdAt,
    updatedAt,
  } = data;

  const invoiceNum =
    invoiceNumber || (id || _id ? `#${(id || _id).substring((id || _id).length - 8)}` : 'INV');

  const patientName =
    typeof patient === 'object' && patient !== null ? patient.name : patient || '-';
  const patientPhone = typeof patient === 'object' && patient !== null ? patient.phone : '';
  const patientPhoto = typeof patient === 'object' && patient !== null ? patient.photo : null;

  const doctorName = typeof doctor === 'object' && doctor !== null ? doctor.name : doctor || '-';
  const doctorSpecialty = typeof doctor === 'object' && doctor !== null ? doctor.specialty : '';

  const branchName = typeof branch === 'object' && branch !== null ? branch.name : branch || '-';

  const serviceName =
    typeof service === 'object' && service !== null ? service.name : service || '-';

  const appointmentId =
    typeof appointment === 'object' && appointment !== null
      ? appointment._id || appointment.id
      : appointment;

  const dateValue = issueDate || createdAt;
  const formattedDate =
    dateValue && dayjs(dateValue).isValid() ? dayjs(dateValue).format('DD MMMM YYYY') : '-';

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  };

  const currency = t('common.currency') || 'EGP';
  const formatMoney = (val) => `${Number(val || 0).toLocaleString()} ${currency}`;

  const getStatusStyles = (val) => {
    if (val === 'paid') {
      return {
        color: 'success.main',
        bgcolor: 'success.light',
      };
    }
    if (val === 'partially_paid') {
      return {
        color: 'warning.main',
        bgcolor: 'warning.light',
      };
    }
    return {
      color: 'error.main',
      bgcolor: 'error.light',
    };
  };

  const handleDownloadPdf = async () => {
    try {
      const [{ pdf }, { saveAs }, { default: InvoicePDF }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('file-saver'),
        import('./invoice-pdf'),
      ]);

      const blob = await pdf(<InvoicePDF invoice={data} />).toBlob();
      const safeInvoiceNum = invoiceNumber || (_id || id || 'INV').substring(0, 8);
      saveAs(blob, `Invoice_${safeInvoiceNum}.pdf`);
      enqueueSnackbar(
        t('invoices.toast.pdf_generated_toast') || 'Invoice PDF downloaded successfully'
      );
    } catch (err) {
      console.error('Failed to generate PDF:', err);
      enqueueSnackbar(t('common.toast_err') || 'Error generating PDF', { variant: 'error' });
    }
  };

  const handleViewPdf = async () => {
    try {
      const [{ pdf }, { default: InvoicePDF }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('./invoice-pdf'),
      ]);

      const blob = await pdf(<InvoicePDF invoice={data} />).toBlob();
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
    } catch (err) {
      console.error('Failed to preview PDF:', err);
      enqueueSnackbar(t('common.toast_err') || 'Error generating PDF', { variant: 'error' });
    }
  };

  return (
    <PopupModal
      width="large"
      title={t('invoices.details.title') || 'Invoice Details'}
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
              <Iconify icon="solar:bill-list-bold" width={30} />
            </Avatar>
            <Box>
              <Typography variant="h6">{invoiceNum}</Typography>
              <Typography variant="body2" color="text.secondary">
                {t('invoices.details.issue_date')}: {formattedDate}
              </Typography>
            </Box>
          </Stack>

          <Chip
            label={t(`invoices.status.${status}`) || status}
            variant="soft"
            sx={{
              fontWeight: 700,
              textTransform: 'capitalize',
              ...getStatusStyles(status),
            }}
          />
        </Stack>

        <Divider />

        {/* Parties & Service Grid */}
        <Grid container spacing={2}>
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
                {t('invoices.details.patient_info') || 'Patient'}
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

          {/* Doctor Box */}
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
                {t('invoices.details.doctor_info') || 'Doctor'}
              </Typography>
              <Box mt={1}>
                <Typography variant="subtitle2" noWrap>
                  {doctorName}
                </Typography>
                {doctorSpecialty && (
                  <Typography variant="caption" color="text.secondary" noWrap>
                    {doctorSpecialty}
                  </Typography>
                )}
              </Box>
            </Box>
          </Grid>

          {/* Branch & Service */}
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
                {t('invoices.details.branch_info') || 'Branch'}
              </Typography>
              <Typography variant="subtitle2" mt={0.5}>
                {branchName}
              </Typography>
              {appointmentId && (
                <Typography variant="caption" color="text.secondary" display="block" mt={0.5}>
                  {t('invoices.details.appointment_info') || 'Appointment'}: #
                  {appointmentId.substring(0, 8)}
                </Typography>
              )}
            </Box>
          </Grid>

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
                {t('invoices.details.service_info') || 'Service Rendered'}
              </Typography>
              <Typography variant="subtitle2" mt={0.5}>
                {serviceName}
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Financial Summary */}
        <Box
          sx={{
            p: 2.5,
            bgcolor: 'background.neutral',
            borderRadius: 1.5,
            border: (theme) => `solid 1px ${theme.palette.divider}`,
          }}
        >
          <Typography variant="subtitle1" fontWeight={700} mb={2}>
            {t('invoices.details.financial_summary') || 'Financial Summary'}
          </Typography>

          <Stack spacing={1.5}>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('invoices.details.price') || 'Unit Price'}:
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                {formatMoney(price)}
              </Typography>
            </Stack>

            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('invoices.details.discount') || 'Discount'}:
              </Typography>
              <Typography variant="body2" fontWeight={600} color="text.secondary">
                - {formatMoney(discount)}
              </Typography>
            </Stack>

            <Divider sx={{ borderStyle: 'dashed' }} />

            <Stack direction="row" justifyContent="space-between">
              <Typography variant="subtitle1" fontWeight={700}>
                {t('invoices.details.total') || 'Net Total'}:
              </Typography>
              <Typography variant="subtitle1" fontWeight={700} color="primary.main">
                {formatMoney(total)}
              </Typography>
            </Stack>

            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('invoices.details.paid_amount') || 'Paid Amount'}:
              </Typography>
              <Typography variant="body2" fontWeight={600} color="success.main">
                {formatMoney(paidAmount)}
              </Typography>
            </Stack>

            <Stack direction="row" justifyContent="space-between">
              <Typography variant="subtitle2" fontWeight={700}>
                {t('invoices.details.remaining_amount') || 'Balance Due'}:
              </Typography>
              <Typography
                variant="subtitle2"
                fontWeight={700}
                color={remainingAmount > 0 ? 'error.main' : 'success.main'}
              >
                {formatMoney(remainingAmount)}
              </Typography>
            </Stack>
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
              {t('invoices.details.notes') || 'Notes'}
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
              {t('invoices.details.created_at')}: {formatDate(createdAt)}
            </Typography>
          )}
          {updatedAt && (
            <Typography variant="caption">
              {t('invoices.details.updated_at')}: {formatDate(updatedAt)}
            </Typography>
          )}
        </Stack>

        {/* Actions Footer */}
        <Stack direction="row" spacing={1.5} justifyContent="flex-end" sx={{ pt: 1 }}>
          <Button
            variant="outlined"
            color="inherit"
            startIcon={<Iconify icon="solar:eye-bold" />}
            onClick={handleViewPdf}
          >
            {t('invoices.actions.view_pdf') || 'View PDF'}
          </Button>

          <Button
            variant="outlined"
            color="info"
            startIcon={<Iconify icon="solar:printer-minimalistic-bold" />}
            onClick={handleDownloadPdf}
          >
            {t('invoices.details.download_pdf') || 'Download PDF'}
          </Button>

          <Button variant="contained" onClick={handleClose}>
            {t('invoices.details.close') || t('common.close') || 'Close'}
          </Button>
        </Stack>
      </Stack>
    </PopupModal>
  );
}

InvoiceDetailsInfoPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
