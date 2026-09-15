import PropTypes from 'prop-types';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid2';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { fDateTime } from 'src/utils/format-time';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import EmptyContent from 'src/components/empty-content';
import { LoadingScreen } from 'src/components/loading-screen';
import { TablePaginationCustomV2 } from 'src/components/table';

import { STATEMENT_ROWS_PER_PAGE_OPTIONS } from '@/constants/helpers';
import {
  getNotes,
  getStatus,
  getRefNumber,
  getEntityName,
  formatCurrency,
  getStatusColor,
  getLinkedInvoice,
  getServicesDisplay,
} from '@/utils/patient';

import {
  notesStyle,
  statusChipStyle,
  invoiceCardStyle,
  invoiceChipStyle,
  paymentCardStyle,
  paymentChipStyle,
  summaryCardStyle,
  summaryChipStyle,
  timelineChipStyle,
  summaryIconBoxStyle,
  tabEmptyContentStyle,
  paymentMethodChipStyle,
  paymentAmountTypographyStyle,
} from './style';

// ----------------------------------------------------------------------

export default function PatientAccountStatementTab({
  summary = { totalBilled: 0, totalPaid: 0, balanceDue: 0 },
  transactions = [],
  isLoading = false,
  error = null,
}) {
  const { t } = useTranslate();
  const theme = useTheme();

  // Pagination state
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const totalBilled = Number(summary?.totalBilled || 0);
  const totalPaid = Number(summary?.totalPaid || 0);
  const balanceDue = Number(summary?.balanceDue ?? totalBilled - totalPaid);

  // Reset page if it exceeds total pages
  useEffect(() => {
    const totalPages = Math.ceil(transactions.length / rowsPerPage);
    if (page > totalPages && totalPages > 0) {
      setPage(1);
    }
  }, [transactions.length, rowsPerPage, page]);

  const handlePageChange = useCallback((event, newPage) => {
    setPage(newPage);
  }, []);

  const handleRowsPerPageChange = useCallback((event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(1);
  }, []);

  const paginatedTransactions = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return transactions.slice(start, start + rowsPerPage);
  }, [transactions, page, rowsPerPage]);

  // Financial summary configuration
  const summaryCards = useMemo(
    () => [
      {
        key: 'billed',
        title: t('patients.statement.summary.totalBilled') || 'Total Billed',
        value: formatCurrency(totalBilled),
        caption: t('patients.statement.invoice') || 'Invoices',
        icon: 'solar:bill-list-bold-duotone',
        color: 'primary',
      },
      {
        key: 'paid',
        title: t('patients.statement.summary.totalPaid') || 'Total Paid',
        value: formatCurrency(totalPaid),
        caption: t('patients.statement.payment') || 'Payments',
        icon: 'solar:card-recive-bold-duotone',
        color: 'success',
      },
      {
        key: 'balance',
        title: t('patients.statement.summary.balanceDue') || 'Balance Due',
        value: formatCurrency(balanceDue),
        caption:
          balanceDue > 0
            ? t('patients.statement.summary.due') || 'Outstanding balance'
            : t('patients.statement.summary.cleared') || 'Account fully settled',
        chip: {
          label:
            balanceDue > 0
              ? t('patients.statement.summary.due') || 'Due'
              : t('patients.statement.summary.cleared') || 'Cleared',
          color: balanceDue > 0 ? 'error' : 'success',
        },
        icon:
          balanceDue > 0 ? 'solar:danger-triangle-bold-duotone' : 'solar:check-circle-bold-duotone',
        color: balanceDue > 0 ? 'error' : 'success',
      },
    ],
    [balanceDue, t, totalBilled, totalPaid]
  );

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <EmptyContent
        filled
        title={t('patients.statement.error')}
        description={error?.message}
        sx={tabEmptyContentStyle}
      />
    );
  }

  return (
    <Stack spacing={3}>
      {/* 1. Summary Cards */}
      <Grid container spacing={2.5}>
        {summaryCards.map((card) => (
          <Grid key={card.key} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card sx={summaryCardStyle(theme, card.color)}>
              <Stack spacing={0.5} sx={{ minWidth: 0 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    {card.title}
                  </Typography>
                  {card.chip && (
                    <Chip
                      size="small"
                      label={card.chip.label}
                      color={card.chip.color}
                      variant="soft"
                      sx={summaryChipStyle}
                    />
                  )}
                </Stack>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    color: card.key === 'balance' ? `${card.color}.main` : 'text.primary',
                  }}
                  noWrap
                >
                  {card.value}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                  {card.caption}
                </Typography>
              </Stack>

              <Box sx={summaryIconBoxStyle(theme, card.color)}>
                <Iconify icon={card.icon} width={30} />
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* 2. Timeline Title Header */}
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
            sx={timelineChipStyle}
          />
        </Stack>
      </Stack>

      {/* 3. Transactions List */}
      {transactions.length === 0 ? (
        <EmptyContent filled title={t('patients.statement.empty')} sx={tabEmptyContentStyle} />
      ) : (
        <Stack spacing={2}>
          {paginatedTransactions.map((item, index) => {
            const actualIndex = (page - 1) * rowsPerPage + index;
            const isPayment =
              (typeof item.type === 'string' && item.type.toUpperCase() === 'PAYMENT') ||
              Boolean(item.paymentMethod || item.paymentNumber);

            const refNumber = getRefNumber(item, actualIndex);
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
                  key={String(item._id || item.id || `payment-${actualIndex}`)}
                  sx={paymentCardStyle(theme)}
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
                          sx={paymentChipStyle}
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
                        sx={paymentMethodChipStyle(theme)}
                      />
                    </Stack>

                    {(linkedInvoice || doctorName || notes) && (
                      <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={2}
                        alignItems={{ xs: 'flex-start', sm: 'center' }}
                        sx={{ pt: 0.5, pb: 0.5, color: 'text.secondary', fontSize: 13 }}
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
                          <Typography variant="caption" sx={notesStyle(theme)}>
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
                      <Typography variant="subtitle1" sx={paymentAmountTypographyStyle}>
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

            const invoiceMetrics = [
              {
                id: 'billed',
                label: t('patients.statement.billed') || 'Billed',
                value: formatCurrency(invoiceBilled),
                color: 'text.primary',
              },
              {
                id: 'paid',
                label: t('patients.statement.paid') || 'Paid',
                value: formatCurrency(invoicePaid),
                color: 'success.main',
              },
              {
                id: 'remaining',
                label: t('patients.statement.remaining') || 'Remaining',
                value: formatCurrency(invoiceRemaining),
                color: invoiceRemaining > 0 ? 'error.main' : 'success.main',
              },
            ];

            return (
              <Card
                key={String(item._id || item.id || `invoice-${actualIndex}`)}
                sx={invoiceCardStyle(theme)}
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
                        sx={invoiceChipStyle}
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
                        sx={statusChipStyle(statusColor)}
                      />
                    )}
                  </Stack>

                  {(doctorName || servicesList || notes) && (
                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      spacing={2}
                      alignItems={{ xs: 'flex-start', sm: 'center' }}
                      flexWrap="wrap"
                      sx={{ pt: 0.5, pb: 0.5, color: 'text.secondary', fontSize: 13 }}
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
                        <Typography variant="caption" sx={notesStyle(theme)}>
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
                      {invoiceMetrics.map((metric, metricIdx) => (
                        <Stack key={metric.id} direction="row" spacing={2} alignItems="center">
                          <Box>
                            <Typography
                              variant="caption"
                              sx={{ color: 'text.secondary' }}
                              display="block"
                            >
                              {metric.label}
                            </Typography>
                            <Typography
                              variant="body2"
                              fontWeight={700}
                              sx={{ color: metric.color }}
                            >
                              {metric.value}
                            </Typography>
                          </Box>
                          {metricIdx < invoiceMetrics.length - 1 && (
                            <Divider
                              orientation="vertical"
                              flexItem
                              sx={{ height: 24, alignSelf: 'center' }}
                            />
                          )}
                        </Stack>
                      ))}
                    </Stack>
                  </Stack>
                </Stack>
              </Card>
            );
          })}
        </Stack>
      )}

      {/* 4. Pagination */}
      {transactions.length > 0 && (
        <TablePaginationCustomV2
          count={transactions.length}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
          rowsPerPageOptions={STATEMENT_ROWS_PER_PAGE_OPTIONS}
        />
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
