import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid2';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';

import { dashboardMetricCardStyle } from './styles';

// ----------------------------------------------------------------------

export default function HomeDashboardSummaryCards({ overview = {}, isLoading = false }) {
  const { t } = useTranslate();
  const theme = useTheme();

  const currency = t('home_dashboard.currency') || 'EGP';

  const totalPatients = overview.totalPatients || 0;
  const newPatientsThisMonth = overview.newPatientsThisMonth || 0;
  const todaysAppointments = overview.todaysAppointments || 0;
  const revenueThisMonth = overview.revenueThisMonth || 0;
  const netProfitThisMonth = overview.netProfitThisMonth || 0;
  const outstandingAmount = overview.outstandingAmount || 0;
  const expensesThisMonth = overview.expensesThisMonth || 0;

  const cards = [
    {
      title: t('home_dashboard.metrics.total_patients') || 'Total Patients',
      value: Number(totalPatients).toLocaleString(),
      subtitle: t('home_dashboard.metrics.all_time') || 'All Time',
      icon: 'solar:users-group-rounded-bold-duotone',
      color: theme.palette.primary.main,
      bgcolor: alpha(theme.palette.primary.main, 0.08),
      size: { xs: 12, sm: 6, md: 3 },
    },
    {
      title: t('home_dashboard.metrics.new_patients') || 'New Patients',
      value: Number(newPatientsThisMonth).toLocaleString(),
      subtitle: t('home_dashboard.metrics.this_month') || 'This Month',
      icon: 'solar:user-plus-bold-duotone',
      color: theme.palette.info.main,
      bgcolor: alpha(theme.palette.info.main, 0.08),
      size: { xs: 12, sm: 6, md: 3 },
    },
    {
      title: t('home_dashboard.metrics.todays_appointments') || "Today's Appointments",
      value: Number(todaysAppointments).toLocaleString(),
      subtitle: t('home_dashboard.metrics.today') || 'Today',
      icon: 'solar:calendar-date-bold-duotone',
      color: theme.palette.warning.main,
      bgcolor: alpha(theme.palette.warning.main, 0.08),
      size: { xs: 12, sm: 6, md: 3 },
    },
    {
      title: t('home_dashboard.metrics.revenue') || 'Revenue This Month',
      value: `${Number(revenueThisMonth).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })} ${currency}`,
      subtitle: t('home_dashboard.metrics.this_month') || 'This Month',
      icon: 'solar:wallet-money-bold-duotone',
      color: theme.palette.success.main,
      bgcolor: alpha(theme.palette.success.main, 0.08),
      size: { xs: 12, sm: 6, md: 3 },
    },
    {
      title: t('home_dashboard.metrics.net_profit') || 'Net Profit',
      value: `${Number(netProfitThisMonth).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })} ${currency}`,
      subtitle: netProfitThisMonth >= 0 ? `+${currency}` : `-${currency}`,
      icon: 'solar:chart-2-bold-duotone',
      color: netProfitThisMonth >= 0 ? theme.palette.success.darker : theme.palette.error.main,
      bgcolor: alpha(netProfitThisMonth >= 0 ? theme.palette.success.main : theme.palette.error.main, 0.08),
      size: { xs: 12, sm: 6, md: 4 },
    },
    {
      title: t('home_dashboard.metrics.outstanding') || 'Outstanding Balance',
      value: `${Number(outstandingAmount).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })} ${currency}`,
      subtitle: t('home_dashboard.metrics.pending_invoices') || 'Unpaid Invoices',
      icon: 'solar:bill-list-bold-duotone',
      color: theme.palette.error.main,
      bgcolor: alpha(theme.palette.error.main, 0.08),
      size: { xs: 12, sm: 6, md: 4 },
    },
    {
      title: t('home_dashboard.metrics.expenses') || 'Expenses This Month',
      value: `${Number(expensesThisMonth).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })} ${currency}`,
      subtitle: t('home_dashboard.metrics.this_month') || 'This Month',
      icon: 'solar:card-bold-duotone',
      color: theme.palette.warning.dark,
      bgcolor: alpha(theme.palette.warning.dark, 0.08),
      size: { xs: 12, sm: 12, md: 4 },
    },
  ];

  return (
    <Grid container spacing={2} mb={3}>
      {cards.map((card, index) => (
        <Grid size={card.size} key={index}>
          <Card sx={dashboardMetricCardStyle(theme)}>
            <Stack spacing={0.5} sx={{ minWidth: 0 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                {card.title}
              </Typography>

              {isLoading ? (
                <Skeleton variant="text" width={120} height={32} />
              ) : (
                <Typography
                  variant="h6"
                  noWrap
                  sx={{
                    fontWeight: 700,
                    color: 'text.primary',
                  }}
                >
                  {card.value}
                </Typography>
              )}

              {isLoading ? (
                <Skeleton variant="text" width={80} height={20} />
              ) : (
                <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 500 }} noWrap>
                  {card.subtitle}
                </Typography>
              )}
            </Stack>

            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 1.5,
                bgcolor: card.bgcolor,
                color: card.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                ml: 2,
              }}
            >
              <Iconify icon={card.icon} width={26} />
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

HomeDashboardSummaryCards.propTypes = {
  overview: PropTypes.object,
  isLoading: PropTypes.bool,
};
