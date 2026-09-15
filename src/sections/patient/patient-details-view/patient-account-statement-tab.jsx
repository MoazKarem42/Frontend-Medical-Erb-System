import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid2';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { useTranslate } from 'src/locales';
import { fDateTime } from 'src/utils/format-time';

import Iconify from 'src/components/iconify';
import EmptyContent from 'src/components/empty-content';

const formatCurrency = (val) => {
  return `${Number(val || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} EGP`;
};

const getEntityName = (entity) => {
  if (!entity) return null;
  if (typeof entity === 'string') return entity;
  if (typeof entity === 'object') return entity.name || entity.title || entity.label || null;
  return String(entity);
};

const getServicesDisplay = (item) => {
  if (Array.isArray(item.services) && item.services.length > 0) {
    return item.services.map(getEntityName).filter(Boolean).join(', ');
  }
  if (Array.isArray(item.items) && item.items.length > 0) {
    return item.items.map(getEntityName).filter(Boolean).join(', ');
  }
  return getEntityName(item.service) || getEntityName(item.serviceName) || null;
};

const getLinkedInvoice = (invoice, invoiceNumber) => {
  if (typeof invoice === 'string') return invoice;
  if (typeof invoice === 'object' && invoice !== null) {
    return invoice.referenceNumber || invoice.invoiceNumber || invoice.code || invoice.name || null;
  }
  return typeof invoiceNumber === 'string' ? invoiceNumber : null;
};

const getRefNumber = (item, index) => {
  const raw =
    item.referenceNumber ||
    item.invoiceNumber ||
    item.paymentNumber ||
    item.receiptNumber ||
    item.code;

  if (raw) {
    if (typeof raw === 'string' || typeof raw === 'number') return String(raw);
    if (typeof raw === 'object') {
      const val = raw.name || raw.number || raw.code || raw._id;
      if (val) return String(val);
    }
  }

  const id = typeof item._id === 'string' ? item._id : typeof item.id === 'string' ? item.id : null;
  return id ? `#${id.slice(-6).toUpperCase()}` : `#${index + 1}`;
};

const getNotes = (item) => {
  const noteVal = item.notes || item.description || item.reason;
  if (!noteVal) return null;
  if (typeof noteVal === 'string') return noteVal;
  if (typeof noteVal === 'object') return noteVal.name || noteVal.text || noteVal.title || null;
  return String(noteVal);
};

const getStatus = (statusVal) => {
  if (!statusVal) return null;
  if (typeof statusVal === 'string') return statusVal.toLowerCase();
  if (typeof statusVal === 'object') {
    const val = statusVal.name || statusVal.value || statusVal.label;
    return val ? String(val).toLowerCase() : null;
  }
  return String(statusVal).toLowerCase();
};

const getStatusColor = (status) => {
  const s = status ? status.replace(/[\s-]/g, '_') : '';
  if (s === 'paid') return 'success';
  if (s === 'partially_paid' || s === 'partial') return 'warning';
  if (s === 'pending') return 'info';
  return 'error';
};

export default function PatientAccountStatementTab({
  summary = { totalBilled: 0, totalPaid: 0, balanceDue: 0 },
  transactions = [],
  isLoading = false,
  error = null,
}) {
  const { t } = useTranslate();
  const theme = useTheme();

  const totalBilled = Number(summary?.totalBilled || 0);
  const totalPaid = Number(summary?.totalPaid || 0);
  const balanceDue = Number(summary?.balanceDue ?? totalBilled - totalPaid);

  if (isLoading) {
    <LoadingScreen />;
  }

  if (error) {
    return (
      <EmptyContent
        filled
        title={t('patients.statement.error')}
        description={error?.message}
        sx={{ py: 6 }}
      />
    );
  }

  return (
    <Stack spacing={3}>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card
            sx={{
              p: 2.5,
              borderRadius: 2,
              border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              bgcolor: alpha(theme.palette.primary.main, 0.03),
              boxShadow: theme.customShadows.card,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: theme.transitions.create(['box-shadow', 'transform'], {
                duration: theme.transitions.duration.shorter,
              }),
              '&:hover': {
                boxShadow: theme.customShadows.z8,
                transform: 'translateY(-2px)',
              },
            }}
          >
            <Stack spacing={0.5} sx={{ minWidth: 0 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                {t('patients.statement.summary.totalBilled') || 'Total Billed'}
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }} noWrap>
                {formatCurrency(totalBilled)}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                {t('patients.statement.invoice') || 'Invoices'}
              </Typography>
            </Stack>

            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: alpha(theme.palette.primary.main, 0.12),
                color: theme.palette.primary.main,
                flexShrink: 0,
              }}
            >
              <Iconify icon="solar:bill-list-bold-duotone" width={30} />
            </Box>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card
            sx={{
              p: 2.5,
              borderRadius: 2,
              border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
              bgcolor: alpha(theme.palette.success.main, 0.03),
              boxShadow: theme.customShadows.card,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: theme.transitions.create(['box-shadow', 'transform'], {
                duration: theme.transitions.duration.shorter,
              }),
              '&:hover': {
                boxShadow: theme.customShadows.z8,
                transform: 'translateY(-2px)',
              },
            }}
          >
            <Stack spacing={0.5} sx={{ minWidth: 0 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                {t('patients.statement.summary.totalPaid') || 'Total Paid'}
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }} noWrap>
                {formatCurrency(totalPaid)}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                {t('patients.statement.payment') || 'Payments'}
              </Typography>
            </Stack>

            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: alpha(theme.palette.success.main, 0.12),
                color: theme.palette.success.main,
                flexShrink: 0,
              }}
            >
              <Iconify icon="solar:card-recive-bold-duotone" width={30} />
            </Box>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 12, md: 4 }}>
          <Card
            sx={{
              p: 2.5,
              borderRadius: 2,
              border: `1px solid ${
                balanceDue > 0
                  ? alpha(theme.palette.error.main, 0.25)
                  : alpha(theme.palette.success.main, 0.2)
              }`,
              bgcolor:
                balanceDue > 0
                  ? alpha(theme.palette.error.main, 0.04)
                  : alpha(theme.palette.success.main, 0.03),
              boxShadow: theme.customShadows.card,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: theme.transitions.create(['box-shadow', 'transform'], {
                duration: theme.transitions.duration.shorter,
              }),
              '&:hover': {
                boxShadow: theme.customShadows.z8,
                transform: 'translateY(-2px)',
              },
            }}
          >
            <Stack spacing={0.5} sx={{ minWidth: 0 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  {t('patients.statement.summary.balanceDue') || 'Balance Due'}
                </Typography>
                <Chip
                  size="small"
                  label={
                    balanceDue > 0
                      ? t('patients.statement.summary.due') || 'Due'
                      : t('patients.statement.summary.cleared') || 'Cleared'
                  }
                  color={balanceDue > 0 ? 'error' : 'success'}
                  variant="soft"
                  sx={{ height: 20, fontSize: 11, fontWeight: 700 }}
                />
              </Stack>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: balanceDue > 0 ? 'error.main' : 'success.main',
                }}
                noWrap
              >
                {formatCurrency(balanceDue)}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                {balanceDue > 0
                  ? t('patients.statement.summary.due') || 'Outstanding balance'
                  : t('patients.statement.summary.cleared') || 'Account fully settled'}
              </Typography>
            </Stack>

            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor:
                  balanceDue > 0
                    ? alpha(theme.palette.error.main, 0.12)
                    : alpha(theme.palette.success.main, 0.12),
                color: balanceDue > 0 ? theme.palette.error.main : theme.palette.success.main,
                flexShrink: 0,
              }}
            >
              <Iconify
                icon={
                  balanceDue > 0
                    ? 'solar:danger-triangle-bold-duotone'
                    : 'solar:check-circle-bold-duotone'
                }
                width={30}
              />
            </Box>
          </Card>
        </Grid>
      </Grid>

      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Iconify icon="solar:history-bold" width={22} sx={{ color: 'text.secondary' }} />
          <Typography variant="subtitle1" fontWeight={700}>
            {t('patients.statement.timelineTitle') || 'Financial Timeline'}
          </Typography>
          <Chip
            size="small"
            label={transactions.length}
            variant="soft"
            color="default"
            sx={{ height: 22, fontSize: 12, fontWeight: 700 }}
          />
        </Stack>
      </Stack>

      {transactions.length === 0 ? (
        <EmptyContent filled title={t('patients.statement.empty')} sx={{ py: 6 }} />
      ) : (
        <Stack spacing={2}>
          {transactions.map((item, index) => {
            const isPayment =
              (typeof item.type === 'string' && item.type.toUpperCase() === 'PAYMENT') ||
              Boolean(item.paymentMethod || item.paymentNumber);

            const refNumber = getRefNumber(item, index);
            const txDate = item.date || item.createdAt || item.issueDate || item.paymentDate;
            const doctorName = getEntityName(item.doctor) || getEntityName(item.doctorName) || null;
            const servicesList = getServicesDisplay(item);
            const notes = getNotes(item);

            if (isPayment) {
              const paymentAmount = Number(item.amount ?? item.paidAmount ?? 0);
              const method =
                getEntityName(item.method) || getEntityName(item.paymentMethod) || 'Cash';
              const linkedInvoice = getLinkedInvoice(item.invoice, item.invoiceNumber);

              return (
                <Card
                  key={String(item._id || item.id || `payment-${index}`)}
                  sx={{
                    p: { xs: 2, sm: 2.5 },
                    borderRadius: 2,
                    border: `1px solid ${alpha(theme.palette.success.main, 0.24)}`,
                    borderLeft: `5px solid ${theme.palette.success.main}`,
                    boxShadow: theme.customShadows.card,
                    bgcolor: theme.palette.background.paper,
                    transition: theme.transitions.create(['box-shadow', 'transform'], {
                      duration: theme.transitions.duration.shorter,
                    }),
                    '&:hover': {
                      boxShadow: theme.customShadows.z8,
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  <Stack spacing={1.5}>
                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      justifyContent="space-between"
                      alignItems={{ xs: 'flex-start', sm: 'center' }}
                      spacing={1}
                    >
                      <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                        <Chip
                          size="small"
                          label={t('patients.statement.payment') || 'Payment'}
                          variant="soft"
                          icon={
                            <Iconify
                              icon="solar:card-recive-bold"
                              width={16}
                              color="success.main"
                            />
                          }
                          sx={{ fontWeight: 700, color: 'success.main', bgcolor: 'success.light' }}
                        />
                        <Typography variant="subtitle2" fontWeight={700}>
                          {refNumber}
                        </Typography>
                        {txDate && (
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <Iconify
                              icon="solar:calendar-date-bold"
                              width={14}
                              sx={{ color: 'text.disabled' }}
                            />
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                              {fDateTime(txDate)}
                            </Typography>
                          </Stack>
                        )}
                      </Stack>

                      <Chip
                        size="small"
                        label={method}
                        variant="outlined"
                        icon={<Iconify icon="solar:wallet-bold" width={14} />}
                        sx={{
                          fontSize: 12,
                          fontWeight: 600,
                          borderColor: alpha(theme.palette.grey[500], 0.32),
                        }}
                      />
                    </Stack>

                    {(linkedInvoice || doctorName || notes) && (
                      <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={2}
                        alignItems={{ xs: 'flex-start', sm: 'center' }}
                        sx={{
                          pt: 0.5,
                          pb: 0.5,
                          color: 'text.secondary',
                          fontSize: 13,
                        }}
                      >
                        {linkedInvoice && (
                          <Stack direction="row" spacing={0.75} alignItems="center">
                            <Iconify
                              icon="solar:link-circle-bold"
                              width={16}
                              sx={{ color: 'primary.main' }}
                            />
                            <span>
                              {t('patients.statement.invoice') || 'Invoice'}:{' '}
                              <strong>{linkedInvoice}</strong>
                            </span>
                          </Stack>
                        )}
                        {doctorName && (
                          <Stack direction="row" spacing={0.75} alignItems="center">
                            <Iconify
                              icon="solar:user-bold"
                              width={16}
                              sx={{ color: 'text.disabled' }}
                            />
                            <span>{doctorName}</span>
                          </Stack>
                        )}
                        {notes && (
                          <Typography
                            variant="caption"
                            sx={{
                              color: 'text.secondary',
                              fontStyle: 'italic',
                              bgcolor: alpha(theme.palette.grey[500], 0.06),
                              px: 1,
                              py: 0.25,
                              borderRadius: 1,
                            }}
                          >
                            {notes}
                          </Typography>
                        )}
                      </Stack>
                    )}

                    <Divider sx={{ borderStyle: 'dashed' }} />

                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      flexWrap="wrap"
                      spacing={1}
                    >
                      <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                        {t('patients.statement.paid') || 'Amount Paid'}:
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 700,
                          color: 'success.main',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                        }}
                      >
                        +{formatCurrency(paymentAmount)}
                      </Typography>
                    </Stack>
                  </Stack>
                </Card>
              );
            }

            const invoiceBilled = Number(
              item.total ?? item.totalAmount ?? item.billedAmount ?? item.amount ?? 0
            );
            const invoicePaid = Number(item.paidAmount ?? item.totalPaid ?? item.paid ?? 0);
            const invoiceRemaining = Number(
              item.remainingAmount ?? item.remaining ?? item.balance ?? invoiceBilled - invoicePaid
            );
            const status = getStatus(item.status);
            const statusColor = getStatusColor(status);

            return (
              <Card
                key={String(item._id || item.id || `invoice-${index}`)}
                sx={{
                  p: { xs: 2, sm: 2.5 },
                  borderRadius: 2,
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                  borderLeft: `5px solid ${theme.palette.primary.main}`,
                  boxShadow: theme.customShadows.card,
                  bgcolor: theme.palette.background.paper,
                  transition: theme.transitions.create(['box-shadow', 'transform'], {
                    duration: theme.transitions.duration.shorter,
                  }),
                  '&:hover': {
                    boxShadow: theme.customShadows.z8,
                    transform: 'translateY(-1px)',
                  },
                }}
              >
                <Stack spacing={1.5}>
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    alignItems={{ xs: 'flex-start', sm: 'center' }}
                    spacing={1}
                  >
                    <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                      <Chip
                        size="small"
                        label={t('patients.statement.invoice') || 'Invoice'}
                        variant="soft"
                        icon={
                          <Iconify icon="solar:bill-list-bold" width={16} color="primary.main" />
                        }
                        sx={{ fontWeight: 700, color: 'primary.main', bgcolor: 'primary.light' }}
                      />
                      <Typography variant="subtitle2" fontWeight={700}>
                        {refNumber}
                      </Typography>
                      {txDate && (
                        <Stack direction="row" spacing={0.5} alignItems="center">
                          <Iconify
                            icon="solar:calendar-date-bold"
                            width={14}
                            sx={{ color: 'text.disabled' }}
                          />
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {fDateTime(txDate)}
                          </Typography>
                        </Stack>
                      )}
                    </Stack>

                    {status && (
                      <Chip
                        size="small"
                        label={status.replace(/[_]/g, ' ').toUpperCase()}
                        sx={{
                          height: 22,
                          fontSize: 11,
                          fontWeight: 700,
                          color: `${statusColor}.main`,
                          bgcolor: `${statusColor}.light`,
                        }}
                      />
                    )}
                  </Stack>
                  {(doctorName || servicesList || notes) && (
                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      spacing={2}
                      alignItems={{ xs: 'flex-start', sm: 'center' }}
                      flexWrap="wrap"
                      sx={{
                        pt: 0.5,
                        pb: 0.5,
                        color: 'text.secondary',
                        fontSize: 13,
                      }}
                    >
                      {doctorName && (
                        <Stack direction="row" spacing={0.75} alignItems="center">
                          <Iconify
                            icon="solar:user-bold"
                            width={16}
                            sx={{ color: 'text.disabled' }}
                          />
                          <span>
                            {t('patients.statement.doctor') || 'Doctor'}:{' '}
                            <strong>{doctorName}</strong>
                          </span>
                        </Stack>
                      )}
                      {servicesList && (
                        <Stack direction="row" spacing={0.75} alignItems="center">
                          <Iconify
                            icon="solar:stethoscope-bold"
                            width={16}
                            sx={{ color: 'primary.main' }}
                          />
                          <span>
                            {t('patients.statement.services') || 'Services'}:{' '}
                            <strong>{servicesList}</strong>
                          </span>
                        </Stack>
                      )}
                      {notes && (
                        <Typography
                          variant="caption"
                          sx={{
                            color: 'text.secondary',
                            fontStyle: 'italic',
                            bgcolor: alpha(theme.palette.grey[500], 0.06),
                            px: 1,
                            py: 0.25,
                            borderRadius: 1,
                          }}
                        >
                          {notes}
                        </Typography>
                      )}
                    </Stack>
                  )}

                  <Divider sx={{ borderStyle: 'dashed' }} />

                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    alignItems={{ xs: 'flex-start', sm: 'center' }}
                    spacing={1.5}
                  >
                    <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
                      <Box>
                        <Typography
                          variant="caption"
                          sx={{ color: 'text.secondary' }}
                          display="block"
                        >
                          {t('patients.statement.billed') || 'Billed'}
                        </Typography>
                        <Typography variant="body2" fontWeight={700}>
                          {formatCurrency(invoiceBilled)}
                        </Typography>
                      </Box>

                      <Divider
                        orientation="vertical"
                        flexItem
                        sx={{ height: 24, alignSelf: 'center' }}
                      />

                      <Box>
                        <Typography
                          variant="caption"
                          sx={{ color: 'text.secondary' }}
                          display="block"
                        >
                          {t('patients.statement.paid') || 'Paid'}
                        </Typography>
                        <Typography variant="body2" fontWeight={700} sx={{ color: 'success.main' }}>
                          {formatCurrency(invoicePaid)}
                        </Typography>
                      </Box>

                      <Divider
                        orientation="vertical"
                        flexItem
                        sx={{ height: 24, alignSelf: 'center' }}
                      />

                      <Box>
                        <Typography
                          variant="caption"
                          sx={{ color: 'text.secondary' }}
                          display="block"
                        >
                          {t('patients.statement.remaining') || 'Remaining'}
                        </Typography>
                        <Typography
                          variant="body2"
                          fontWeight={700}
                          sx={{ color: invoiceRemaining > 0 ? 'error.main' : 'success.main' }}
                        >
                          {formatCurrency(invoiceRemaining)}
                        </Typography>
                      </Box>
                    </Stack>
                  </Stack>
                </Stack>
              </Card>
            );
          })}
        </Stack>
      )}
    </Stack>
  );
}

PatientAccountStatementTab.propTypes = {
  summary: PropTypes.shape({
    totalBilled: PropTypes.number,
    totalPaid: PropTypes.number,
    balanceDue: PropTypes.number,
  }),
  transactions: PropTypes.arrayOf(PropTypes.object),
  isLoading: PropTypes.bool,
  error: PropTypes.any,
};
