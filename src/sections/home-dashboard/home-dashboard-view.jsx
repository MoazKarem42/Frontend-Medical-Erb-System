import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Container from '@mui/material/Container';
import InputLabel from '@mui/material/InputLabel';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import FormControl from '@mui/material/FormControl';
import { useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useTranslate } from 'src/locales';
import { useAuthContext } from 'src/auth/hooks';

import Iconify from 'src/components/iconify';
import PageHeader from 'src/components/shared/page-header';
import { useSettingsContext } from 'src/components/settings';
import { ForbiddenIllustration } from 'src/assets/illustrations';

import { dashboardFilterBarStyle } from './styles';
import { useHomeDashboard } from './hooks/use-home-dashboard';
import HomeDashboardCharts from './home-dashboard-charts';
import HomeDashboardSummaryCards from './home-dashboard-summary-cards';

// ----------------------------------------------------------------------

export default function HomeDashboardView() {
  const { t } = useTranslate();
  const theme = useTheme();
  const router = useRouter();
  const settings = useSettingsContext();
  const { user } = useAuthContext();

  const userRole = user?.data?.role ? String(user?.data?.role).toLowerCase() : '';
  const isAuthorized = !userRole || ['admin', 'accountant'].includes(userRole);

  const {
    month,
    year,
    branch,
    overview,
    analytics,
    isLoading,
    isError,
    monthOptions,
    yearOptions,
    branchOptions,
    isBranchesLoading,
    handleMonthChange,
    handleYearChange,
    handleBranchChange,
    handleResetFilters,
    handleRefresh,
  } = useHomeDashboard();

  if (!isAuthorized) {
    return (
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <Stack
          sx={{
            py: 12,
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          <ForbiddenIllustration sx={{ height: 260, mb: 4 }} />
          <Typography variant="h4" sx={{ mb: 1.5, fontWeight: 700 }}>
            {t('common.access_denied') || 'Access Denied'}
          </Typography>
          <Typography sx={{ color: 'text.secondary', maxWidth: 480 }}>
            {t('common.no_permission') ||
              'You do not have sufficient permissions to view the Home Dashboard.'}
          </Typography>
        </Stack>
      </Container>
    );
  }

  return (
    <Container maxWidth={settings.themeStretch ? false : 'xl'}>
      <PageHeader
        title={t('home_dashboard.title') || 'Home Dashboard'}
        rightSection={
          <Stack direction="row" spacing={1} alignItems="center">
            <Button
              size="small"
              variant="contained"
              color="primary"
              startIcon={<Iconify icon="solar:bell-bing-bold-duotone" width={18} />}
              onClick={() => router.push(paths.dashboard.reminders.root)}
              sx={{
                boxShadow: theme.customShadows.primary,
              }}
            >
              {t('navigation.reminders') || 'Reminders & Follow-ups'}
            </Button>

            <Button
              size="small"
              variant="outlined"
              color="inherit"
              startIcon={<Iconify icon="solar:restart-bold-duotone" width={18} />}
              onClick={handleResetFilters}
            >
              {t('home_dashboard.filters.reset') || 'Reset Filters'}
            </Button>

            <IconButton
              color="primary"
              onClick={handleRefresh}
              disabled={isLoading}
              sx={{
                bgcolor: 'background.paper',
                border: `1px solid ${theme.palette.divider}`,
                boxShadow: theme.customShadows.card,
              }}
            >
              <Iconify icon="solar:refresh-bold-duotone" width={20} />
            </IconButton>
          </Stack>
        }
      />

      <Box my={2.5} sx={{ width: '100%', height: '1px', bgcolor: 'divider' }} />

      {/* Filter Toolbar */}
      <Card sx={dashboardFilterBarStyle(theme)}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          alignItems={{ xs: 'stretch', md: 'center' }}
          justifyContent="space-between"
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <Iconify icon="solar:filter-bold-duotone" width={22} sx={{ color: 'primary.main' }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              {t('home_dashboard.filters.title') || 'Filter Dashboard'}
            </Typography>
          </Stack>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            alignItems="center"
            sx={{ flexGrow: { md: 1 }, maxWidth: { md: 650 }, ml: { md: 'auto' } }}
          >
            {/* Month Filter */}
            <FormControl size="small" fullWidth>
              <InputLabel id="dashboard-filter-month-label">
                {t('home_dashboard.filters.month') || 'Month'}
              </InputLabel>
              <Select
                labelId="dashboard-filter-month-label"
                value={month}
                label={t('home_dashboard.filters.month') || 'Month'}
                onChange={handleMonthChange}
              >
                {monthOptions.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Year Filter */}
            <FormControl size="small" fullWidth sx={{ minWidth: 110 }}>
              <InputLabel id="dashboard-filter-year-label">
                {t('home_dashboard.filters.year') || 'Year'}
              </InputLabel>
              <Select
                labelId="dashboard-filter-year-label"
                value={year}
                label={t('home_dashboard.filters.year') || 'Year'}
                onChange={handleYearChange}
              >
                {yearOptions.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Branch Filter */}
            <FormControl size="small" fullWidth sx={{ minWidth: 160 }}>
              <InputLabel id="dashboard-filter-branch-label">
                {t('home_dashboard.filters.branch') || 'Branch'}
              </InputLabel>
              <Select
                labelId="dashboard-filter-branch-label"
                value={branch}
                label={t('home_dashboard.filters.branch') || 'Branch'}
                onChange={handleBranchChange}
                disabled={isBranchesLoading}
              >
                {branchOptions.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </Stack>
      </Card>

      {/* Error Banner */}
      {isError && (
        <Alert
          severity="error"
          sx={{ mb: 3 }}
          action={
            <Button color="inherit" size="small" onClick={handleRefresh}>
              {t('common.retry') || 'Retry'}
            </Button>
          }
        >
          {t('home_dashboard.errors.fetch_failed') ||
            'Failed to load dashboard statistics. Please try again.'}
        </Alert>
      )}

      {/* 1. KPI Metric Summary Cards Grid */}
      <HomeDashboardSummaryCards overview={overview} isLoading={isLoading} />

      {/* 2. Charts Visualizations Grid */}
      <HomeDashboardCharts overview={overview} analytics={analytics} isLoading={isLoading} />
    </Container>
  );
}
