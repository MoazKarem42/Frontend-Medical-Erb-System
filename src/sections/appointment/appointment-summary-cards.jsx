import i18next from 'i18next';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid2';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { useTranslate } from 'src/locales';
import { useGetAppointmentSummary } from 'src/services/appointment/queries';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function AppointmentSummaryCards({ filters }) {
  const { t } = useTranslate();
  const theme = useTheme();

  const { data: summaryData, isLoading } = useGetAppointmentSummary(
    i18next.language,
    true,
    filters
  );

  const total = summaryData?.total || 0;
  const completed = summaryData?.completed || 0;
  const scheduled = summaryData?.scheduled || 0;
  const cancelled = summaryData?.cancelled || 0;
  const noShow = summaryData?.noShow || 0;

  const completedRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const cards = [
    {
      title: t('appointments.summary.total_appointments') || 'Total Appointments',
      value: Number(total).toLocaleString(),
      subtitle: t('appointments.summary.all_appointments') || 'All recorded visits',
      icon: 'solar:calendar-date-bold-duotone',
      color: theme.palette.primary.main,
      bgcolor: alpha(theme.palette.primary.main, 0.08),
    },
    {
      title: t('appointments.summary.completed') || 'Completed',
      value: Number(completed).toLocaleString(),
      subtitle:
        total > 0
          ? `${completedRate}% ${t('appointments.summary.completed_desc') || 'of total'}`
          : t('appointments.summary.completed_desc') || 'Completed visits',
      icon: 'solar:check-circle-bold-duotone',
      color: theme.palette.success.main,
      bgcolor: alpha(theme.palette.success.main, 0.08),
    },
    {
      title: t('appointments.summary.upcoming') || 'Upcoming / Scheduled',
      value: Number(scheduled).toLocaleString(),
      subtitle: t('appointments.summary.upcoming_desc') || 'Scheduled & confirmed',
      icon: 'solar:clock-circle-bold-duotone',
      color: theme.palette.info.main,
      bgcolor: alpha(theme.palette.info.main, 0.08),
    },
    {
      title: t('appointments.summary.cancelled') || 'Cancelled',
      value: Number(cancelled).toLocaleString(),
      subtitle: `${noShow} ${t('appointments.summary.no_show') || 'No-show'}`,
      icon: 'solar:close-circle-bold-duotone',
      color: theme.palette.error.main,
      bgcolor: alpha(theme.palette.error.main, 0.08),
    },
  ];

  return (
    <Grid container spacing={2} mb={3}>
      {cards.map((card, index) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
          <Card
            sx={{
              p: 2.5,
              borderRadius: 2,
              boxShadow: theme.customShadows.card,
              border: `1px solid ${theme.palette.divider}`,
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Stack spacing={0.5} sx={{ minWidth: 0 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                {card.title}
              </Typography>

              {isLoading ? (
                <Skeleton variant="text" width={100} height={32} />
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

AppointmentSummaryCards.propTypes = {
  filters: PropTypes.object,
};
