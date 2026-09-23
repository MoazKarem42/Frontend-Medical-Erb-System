import PropTypes from 'prop-types';
import { useState } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { mainCardStyle } from 'src/shared';

import Iconify from 'src/components/iconify';
import BackHead from 'src/components/shared/back-head';
import EmptyContent from 'src/components/empty-content';
import { useSettingsContext } from 'src/components/settings';
import { LoadingScreen } from 'src/components/loading-screen';
import { usePermission } from 'src/hooks/use-permission';

import DoctorDetailsCard from './doctor-details-card';
import DoctorPatientsTab from './doctor-patients-tab';
import { useDoctorDetails } from '../hooks/use-doctor-details';
import DoctorCreateEditPopup from '../doctor-create-edit-popup';

// ----------------------------------------------------------------------

export default function DoctorDetailsView({ id }) {
  const router = useRouter();
  const settings = useSettingsContext();
  const { haveAccess } = usePermission('doctors');

  const [patientsCount, setPatientsCount] = useState(0);

  const {
    t,
    doctor,
    isLoadingDoctor,
    doctorError,
    branchName,
    workingHours,
    formatDate,
    formatDateTime,
    currentTab,
    setCurrentTab,
    openEditDoctor,
    setOpenEditDoctor,
    handleDoctorUpdated,
  } = useDoctorDetails(id);

  if (isLoadingDoctor) {
    return <LoadingScreen />;
  }

  if (!doctor || doctorError) {
    return (
      <Container maxWidth={settings.themeStretch ? false : 'lg'} sx={{ py: 5 }}>
        <EmptyContent title={t('doctors.not_found') || 'Doctor not found'} />
      </Container>
    );
  }

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      {/* 1. Header with Back Button & Actions */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        justifyContent="space-between"
        spacing={2}
        mb={3}
      >
        <BackHead
          title={t('doctors.details.back_to_doctors') || 'Back to Doctors'}
          handleBack={() => router.push(paths.dashboard.doctors.root)}
          sx={{ mb: 0 }}
        />

        <Stack direction="row" spacing={1.5} alignItems="center">
          {haveAccess('edit') && (
            <Button
              variant="contained"
              color="primary"
              startIcon={<Iconify icon="solar:pen-bold" width={16} />}
              onClick={() => setOpenEditDoctor(true)}
              sx={{ px: 2 }}
            >
              {t('doctors.actions.edit') || 'Edit Doctor'}
            </Button>
          )}
        </Stack>
      </Stack>

      {/* 2. Doctor Profile Modern Card */}
      <DoctorDetailsCard
        doctor={doctor}
        branchName={branchName}
        workingHours={workingHours}
        formatDate={formatDate}
        formatDateTime={formatDateTime}
      />

      {/* 3. Tabbed Section */}
      <Card sx={{ ...mainCardStyle, p: { xs: 2, md: 3 }, mb: 4 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={2}
          mb={2.5}
        >
          <Tabs
            value={currentTab}
            onChange={(e, val) => setCurrentTab(val)}
            sx={{
              minHeight: 48,
              '& .MuiTab-root': {
                minHeight: 48,
                fontSize: 15,
                fontWeight: 600,
                textTransform: 'none',
              },
            }}
          >
            <Tab
              icon={<Iconify icon="solar:users-group-rounded-bold-duotone" width={20} />}
              iconPosition="start"
              label={
                <Stack direction="row" alignItems="center" spacing={1}>
                  <span>{t('patients.title') }</span>
                  <Chip
                    size="small"
                    label={patientsCount}
                    variant={currentTab === 0 ? 'filled' : 'soft'}
                    color={currentTab === 0 ? 'primary' : 'default'}
                    sx={{ height: 20, fontSize: 11, fontWeight: 700 }}
                  />
                </Stack>
              }
            />
          </Tabs>
        </Stack>

        {/* Tab 0: Assigned Patients Table */}
        {currentTab === 0 && (
          <DoctorPatientsTab
            doctorId={id}
            onTotalCountChange={setPatientsCount}
          />
        )}
      </Card>

      {/* 4. Edit Doctor Popup */}
      <DoctorCreateEditPopup
        open={openEditDoctor}
        handleClose={() => {
          setOpenEditDoctor(false);
          handleDoctorUpdated();
        }}
        data={doctor}
      />
    </Container>
  );
}

DoctorDetailsView.propTypes = {
  id: PropTypes.string.isRequired,
};
