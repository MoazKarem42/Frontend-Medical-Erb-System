import { useMemo, useState } from 'react';

// from mui
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Alert from '@mui/material/Alert';

// from components
import PageHeader from '@/components/shared/page-header';
import Iconify from 'src/components/iconify';
import { LoadingScreen } from 'src/components/loading-screen';
import { useSettingsContext } from 'src/components/settings';

// from hooks & sections
import useClinicSettings from './hooks/use-clinic-settings';
import ClinicInformationTab from './clinic-information-tab';

// ----------------------------------------------------------------------

export default function ClinicSettingsView() {
  const themeSettings = useSettingsContext();
  const clinicSettings = useClinicSettings();

  const { t, currentClinicId, isLoadingClinic } = clinicSettings;

  const [currentTab, setCurrentTab] = useState('clinic_info');

  // Sidebar tab definitions - ready to accept future tabs without restructuring
  const TABS = useMemo(
    () => [
      {
        value: 'clinic_info',
        label: t('clinics.settings.tabs.clinic_info') || 'Clinic Information',
        icon: <Iconify icon="solar:hospital-bold" width={22} />,
        component: <ClinicInformationTab settings={clinicSettings} />,
      },
      // Future tabs can be added here without restructuring
    ],
    [t, clinicSettings]
  );

  const activeTabContent = useMemo(() => {
    const active = TABS.find((tab) => tab.value === currentTab);
    return active ? active.component : null;
  }, [TABS, currentTab]);

  return (
    <Container maxWidth={themeSettings.themeStretch ? false : 'lg'}>
      <PageHeader
        title={t('clinics.settings.title') || 'Clinic Settings'}
      />

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'divider' }} />

      {!currentClinicId && !isLoadingClinic && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          {t('clinics.settings.no_clinic_id') ||
            'No clinic ID associated with the current session. Please log in again.'}
        </Alert>
      )}

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={3}
        alignItems={{ xs: 'stretch', md: 'flex-start' }}
      >
        {/* Left Sidebar with Tabs */}
        <Card
          sx={{
            width: { xs: '100%', md: 280 },
            flexShrink: 0,
            p: 1.5,
          }}
        >
          <Tabs
            value={currentTab}
            onChange={(e, val) => setCurrentTab(val)}
            orientation="vertical"
            sx={{
              '& .MuiTabs-flexContainer': {
                gap: 0.5,
              },
              '& .MuiTabs-indicator': {
                display: 'none',
              },
              '& .MuiTab-root': {
                minHeight: 48,
                borderRadius: 1,
                justifyContent: 'flex-start',
                px: 2,
                py: 1.5,
                fontSize: 14,
                fontWeight: 600,
                textTransform: 'none',
                color: 'text.secondary',
                transition: (theme) =>
                  theme.transitions.create(['background-color', 'color'], {
                    duration: theme.transitions.duration.shorter,
                  }),
                '&:hover': {
                  bgcolor: (theme) => theme.palette.action.hover,
                  color: 'text.primary',
                },
                '&.Mui-selected': {
                  color: 'primary.main',
                  bgcolor: (theme) => theme.palette.primary.lighter,
                  fontWeight: 700,
                },
              },
            }}
          >
            {TABS.map((tab) => (
              <Tab
                key={tab.value}
                value={tab.value}
                label={tab.label}
                icon={tab.icon}
                iconPosition="start"
              />
            ))}
          </Tabs>
        </Card>

        {/* Right Main Content Area */}
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          {isLoadingClinic ? <LoadingScreen /> : activeTabContent}
        </Box>
      </Stack>
    </Container>
  );
}
