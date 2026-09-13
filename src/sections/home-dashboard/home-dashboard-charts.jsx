import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid2';
import Skeleton from '@mui/material/Skeleton';
import CardHeader from '@mui/material/CardHeader';
import { useTheme } from '@mui/material/styles';

import { useTranslate } from 'src/locales';

import Chart, { useChart } from 'src/components/chart';
import EmptyContent from 'src/components/empty-content';

import { dashboardCardStyle } from './styles';

// ----------------------------------------------------------------------

export function RevenueTrendChart({ revenueTrend = [], isLoading = false }) {
  const { t } = useTranslate();
  const theme = useTheme();
  const currency = t('home_dashboard.currency') || 'EGP';

  const categories = revenueTrend.map((item) => {
    if (!item?.date) return '';
    const parts = item.date.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}`;
    }
    return item.date;
  });

  const seriesData = revenueTrend.map((item) => item?.revenue || 0);
  const hasData = seriesData.some((val) => val > 0);

  const chartOptions = useChart({
    colors: [theme.palette.primary.main],
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.45,
        opacityTo: 0.05,
        stops: [20, 100],
      },
    },
    xaxis: {
      categories,
      labels: {
        rotate: -45,
        rotateAlways: categories.length > 15,
        hideOverlappingLabels: true,
      },
      tooltip: {
        enabled: false,
      },
    },
    yaxis: {
      labels: {
        formatter: (value) => Number(value).toLocaleString(),
      },
    },
    tooltip: {
      y: {
        formatter: (value) =>
          `${Number(value).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })} ${currency}`,
      },
    },
  });

  return (
    <Card sx={{ ...dashboardCardStyle(theme), height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardHeader
        title={t('home_dashboard.charts.revenue_trend.title') || 'Revenue Trend'}
        subheader={t('home_dashboard.charts.revenue_trend.subtitle') || 'Daily revenue flow for the selected month'}
      />

      <Box sx={{ p: 3, pb: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }} dir="ltr">
        {isLoading ? (
          <Skeleton variant="rectangular" width="100%" height={320} sx={{ borderRadius: 1.5 }} />
        ) : !hasData && revenueTrend.length === 0 ? (
          <Box sx={{ height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <EmptyContent title={t('home_dashboard.empty.no_data') || 'No data available'} />
          </Box>
        ) : (
          <Chart
            type="area"
            series={[
              {
                name: t('home_dashboard.charts.revenue_trend.series_revenue') || 'Revenue',
                data: seriesData,
              },
            ]}
            options={chartOptions}
            height={320}
          />
        )}
      </Box>
    </Card>
  );
}

RevenueTrendChart.propTypes = {
  revenueTrend: PropTypes.array,
  isLoading: PropTypes.bool,
};

// ----------------------------------------------------------------------

export function DoctorPerformanceChart({ doctorPerformance = [], isLoading = false }) {
  const { t } = useTranslate();
  const theme = useTheme();
  const currency = t('home_dashboard.currency') || 'EGP';

  const categories = doctorPerformance.map((doc) => doc.doctorName || 'Doctor');
  const revenueSeries = doctorPerformance.map((doc) => doc.revenue || 0);
  const apptSeries = doctorPerformance.map((doc) => doc.appointmentsCount || 0);
  const hasData = doctorPerformance.length > 0;

  const chartOptions = useChart({
    colors: [theme.palette.primary.main, theme.palette.info.main],
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent'],
    },
    plotOptions: {
      bar: {
        columnWidth: '45%',
        borderRadius: 4,
      },
    },
    xaxis: {
      categories,
      labels: {
        rotate: -30,
        rotateAlways: categories.length > 5,
        hideOverlappingLabels: true,
      },
    },
    yaxis: [
      {
        title: {
          text: t('home_dashboard.charts.doctor_performance.series_revenue') || 'Revenue',
        },
        labels: {
          formatter: (value) => Number(value).toLocaleString(),
        },
      },
      {
        opposite: true,
        title: {
          text: t('home_dashboard.charts.doctor_performance.series_appointments') || 'Appointments',
        },
        labels: {
          formatter: (value) => Number(value).toLocaleString(),
        },
      },
    ],
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (value, { seriesIndex }) =>
          seriesIndex === 0
            ? `${Number(value).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })} ${currency}`
            : `${Number(value).toLocaleString()} ${t('home_dashboard.charts.doctor_performance.series_appointments') || 'Appointments'}`,
      },
    },
  });

  return (
    <Card sx={{ ...dashboardCardStyle(theme), height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardHeader
        title={t('home_dashboard.charts.doctor_performance.title') || 'Doctor Performance'}
        subheader={t('home_dashboard.charts.doctor_performance.subtitle') || 'Top doctors by revenue and completed appointments'}
      />

      <Box sx={{ p: 3, pb: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }} dir="ltr">
        {isLoading ? (
          <Skeleton variant="rectangular" width="100%" height={320} sx={{ borderRadius: 1.5 }} />
        ) : !hasData ? (
          <Box sx={{ height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <EmptyContent title={t('home_dashboard.empty.no_doctors') || 'No doctor performance data'} />
          </Box>
        ) : (
          <Chart
            type="bar"
            series={[
              {
                name: t('home_dashboard.charts.doctor_performance.series_revenue') || 'Revenue',
                data: revenueSeries,
              },
              {
                name: t('home_dashboard.charts.doctor_performance.series_appointments') || 'Appointments',
                data: apptSeries,
              },
            ]}
            options={chartOptions}
            height={320}
          />
        )}
      </Box>
    </Card>
  );
}

DoctorPerformanceChart.propTypes = {
  doctorPerformance: PropTypes.array,
  isLoading: PropTypes.bool,
};

// ----------------------------------------------------------------------

export function BranchRevenueChart({ revenueByBranch = [], isLoading = false }) {
  const { t } = useTranslate();
  const theme = useTheme();
  const currency = t('home_dashboard.currency') || 'EGP';

  const categories = revenueByBranch.map((b) => b.branchName || 'Branch');
  const seriesData = revenueByBranch.map((b) => b.revenue || 0);
  const hasData = revenueByBranch.length > 0 && seriesData.some((v) => v > 0);

  const chartOptions = useChart({
    colors: [theme.palette.warning.main],
    plotOptions: {
      bar: {
        columnWidth: '35%',
        borderRadius: 4,
      },
    },
    xaxis: {
      categories,
      labels: {
        rotate: -30,
        rotateAlways: categories.length > 4,
        hideOverlappingLabels: true,
      },
    },
    yaxis: {
      labels: {
        formatter: (value) => Number(value).toLocaleString(),
      },
    },
    tooltip: {
      y: {
        formatter: (value) =>
          `${Number(value).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })} ${currency}`,
      },
    },
  });

  return (
    <Card sx={{ ...dashboardCardStyle(theme), height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardHeader
        title={t('home_dashboard.charts.revenue_by_branch.title') || 'Revenue by Branch'}
        subheader={t('home_dashboard.charts.revenue_by_branch.subtitle') || 'Revenue distribution across clinic branches'}
      />

      <Box sx={{ p: 3, pb: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }} dir="ltr">
        {isLoading ? (
          <Skeleton variant="rectangular" width="100%" height={320} sx={{ borderRadius: 1.5 }} />
        ) : !hasData ? (
          <Box sx={{ height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <EmptyContent title={t('home_dashboard.empty.no_branches') || 'No branch records found'} />
          </Box>
        ) : (
          <Chart
            type="bar"
            series={[
              {
                name: t('home_dashboard.charts.revenue_by_branch.series_revenue') || 'Revenue',
                data: seriesData,
              },
            ]}
            options={chartOptions}
            height={320}
          />
        )}
      </Box>
    </Card>
  );
}

BranchRevenueChart.propTypes = {
  revenueByBranch: PropTypes.array,
  isLoading: PropTypes.bool,
};

// ----------------------------------------------------------------------

export function TopServicesChart({ topServices = [], isLoading = false }) {
  const { t } = useTranslate();
  const theme = useTheme();
  const currency = t('home_dashboard.currency') || 'EGP';

  const labels = topServices.map((s) => s.serviceName || 'Service');
  const series = topServices.map((s) => s.revenue || 0);
  const hasData = topServices.length > 0 && series.some((v) => v > 0);

  const chartOptions = useChart({
    labels,
    colors: [
      theme.palette.primary.main,
      theme.palette.info.main,
      theme.palette.warning.main,
      theme.palette.error.main,
      theme.palette.success.main,
      theme.palette.secondary.main,
      theme.palette.info.dark,
      theme.palette.warning.dark,
    ],
    stroke: { show: false },
    legend: {
      position: 'bottom',
      horizontalAlign: 'center',
    },
    tooltip: {
      fillSeriesColor: false,
      y: {
        formatter: (value) =>
          `${Number(value).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })} ${currency}`,
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: '72%',
          labels: {
            value: {
              formatter: (val) => `${Number(val).toLocaleString()} ${currency}`,
            },
            total: {
              formatter: (w) => {
                const sum = w.globals.seriesTotals.reduce((a, b) => a + b, 0);
                return `${Number(sum).toLocaleString()} ${currency}`;
              },
            },
          },
        },
      },
    },
  });

  return (
    <Card sx={{ ...dashboardCardStyle(theme), height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardHeader
        title={t('home_dashboard.charts.top_services.title') || 'Top Services'}
        subheader={t('home_dashboard.charts.top_services.subtitle') || 'Services generating the most revenue'}
      />

      <Box sx={{ p: 3, pb: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }} dir="ltr">
        {isLoading ? (
          <Skeleton variant="rectangular" width="100%" height={320} sx={{ borderRadius: 1.5 }} />
        ) : !hasData ? (
          <Box sx={{ height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <EmptyContent title={t('home_dashboard.empty.no_services') || 'No top services data'} />
          </Box>
        ) : (
          <Chart type="donut" series={series} options={chartOptions} height={320} />
        )}
      </Box>
    </Card>
  );
}

TopServicesChart.propTypes = {
  topServices: PropTypes.array,
  isLoading: PropTypes.bool,
};

// ----------------------------------------------------------------------

export function AppointmentStatusChart({ overview = {}, isLoading = false }) {
  const { t } = useTranslate();
  const theme = useTheme();

  const completed = overview.completedAppointmentsThisMonth || 0;
  const cancelled = overview.cancelledAppointmentsThisMonth || 0;
  const noShow = overview.noShowAppointmentsThisMonth || 0;

  const total = completed + cancelled + noShow;
  const series = [completed, cancelled, noShow];
  const hasData = total > 0;

  const labels = [
    t('home_dashboard.charts.appointment_status.completed') || 'Completed',
    t('home_dashboard.charts.appointment_status.cancelled') || 'Cancelled',
    t('home_dashboard.charts.appointment_status.no_show') || 'No-show',
  ];

  const chartOptions = useChart({
    labels,
    colors: [theme.palette.success.main, theme.palette.error.main, theme.palette.warning.main],
    stroke: { show: false },
    legend: {
      position: 'bottom',
      horizontalAlign: 'center',
    },
    tooltip: {
      fillSeriesColor: false,
      y: {
        formatter: (value) => `${Number(value).toLocaleString()}`,
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: '72%',
          labels: {
            value: {
              formatter: (val) => `${Number(val).toLocaleString()}`,
            },
            total: {
              formatter: () => `${Number(total).toLocaleString()}`,
            },
          },
        },
      },
    },
  });

  return (
    <Card sx={{ ...dashboardCardStyle(theme), height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardHeader
        title={t('home_dashboard.charts.appointment_status.title') || 'Appointment Status Breakdown'}
        subheader={t('home_dashboard.charts.appointment_status.subtitle') || 'Monthly appointment distribution'}
      />

      <Box sx={{ p: 3, pb: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }} dir="ltr">
        {isLoading ? (
          <Skeleton variant="rectangular" width="100%" height={320} sx={{ borderRadius: 1.5 }} />
        ) : !hasData ? (
          <Box sx={{ height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <EmptyContent title={t('home_dashboard.empty.no_data') || 'No appointment status data'} />
          </Box>
        ) : (
          <Chart type="donut" series={series} options={chartOptions} height={320} />
        )}
      </Box>
    </Card>
  );
}

AppointmentStatusChart.propTypes = {
  overview: PropTypes.object,
  isLoading: PropTypes.bool,
};

// ----------------------------------------------------------------------

export default function HomeDashboardCharts({ overview = {}, analytics = {}, isLoading = false }) {
  return (
    <Grid container spacing={3} alignItems="stretch">
      {/* 1. Daily Revenue Trend (Area Chart) - Full width or 8 cols */}
      <Grid size={{ xs: 12, lg: 8 }} sx={{ display: 'flex' }}>
        <Box sx={{ width: '100%' }}>
          <RevenueTrendChart revenueTrend={analytics.revenueTrend || []} isLoading={isLoading} />
        </Box>
      </Grid>

      {/* 2. Appointment Status Breakdown (Donut Chart) - 4 cols */}
      <Grid size={{ xs: 12, lg: 4 }} sx={{ display: 'flex' }}>
        <Box sx={{ width: '100%' }}>
          <AppointmentStatusChart overview={overview} isLoading={isLoading} />
        </Box>
      </Grid>

      {/* 3. Doctor Performance (Column/Bar Chart) - 6 cols */}
      <Grid size={{ xs: 12, lg: 6 }} sx={{ display: 'flex' }}>
        <Box sx={{ width: '100%' }}>
          <DoctorPerformanceChart
            doctorPerformance={analytics.doctorPerformance || []}
            isLoading={isLoading}
          />
        </Box>
      </Grid>

      {/* 4. Top Services (Donut Chart) - 6 cols */}
      <Grid size={{ xs: 12, lg: 6 }} sx={{ display: 'flex' }}>
        <Box sx={{ width: '100%' }}>
          <TopServicesChart topServices={analytics.topServices || []} isLoading={isLoading} />
        </Box>
      </Grid>

      {/* 5. Revenue by Branch (Column/Bar Chart) - Full width 
      <Grid size={{ xs: 12 }} sx={{ display: 'flex' }}>
        <Box sx={{ width: '100%' }}>
          <BranchRevenueChart
            revenueByBranch={analytics.revenueByBranch || []}
            isLoading={isLoading}
          />
        </Box>
      </Grid>
      */}
    </Grid>
  );
}

HomeDashboardCharts.propTypes = {
  overview: PropTypes.object,
  analytics: PropTypes.object,
  isLoading: PropTypes.bool,
};