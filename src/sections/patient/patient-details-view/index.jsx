import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { usePermission } from '@/hooks/use-permission';

import { mainCardStyle } from 'src/shared';

import Iconify from 'src/components/iconify';
import BackHead from 'src/components/shared/back-head';
import EmptyContent from 'src/components/empty-content';
import { useSettingsContext } from 'src/components/settings';
import { LoadingScreen } from 'src/components/loading-screen';

import { usePatientDetails } from '../hooks/use-patient-details';
import PatientDetailsCard from './patient-details-card';
import PatientDetailsDialogs from './patient-details-dialogs';
import PatientPrescriptionsTab from './patient-prescriptions-tab';
import PatientMedicalRecordsTab from './patient-medical-records-tab';
import PatientAccountStatementTab from './patient-account-statement-tab';

// ----------------------------------------------------------------------

export default function PatientDetailsView({ id }) {
  const router = useRouter();
  const settings = useSettingsContext();

  const { haveAccess: haveAccessPatients } = usePermission('patients');
  const { haveAccess: haveAccessMedicalRecords } = usePermission('medicalRecords');
  const { haveAccess: haveAccessPrescriptions } = usePermission('prescriptions');

  const details = usePatientDetails(id);
  const { t, patient, isLoadingPatient, patientError } = details;

 
  if (isLoadingPatient) {
    return <LoadingScreen />;
  }

  if (!patient || patientError) {
    return (
      <Container maxWidth={settings.themeStretch ? false : 'lg'} sx={{ py: 5 }}>
        <EmptyContent title={t('patients.not_found') || 'Patient not found'} />
      </Container>
    );
  }

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
    
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        justifyContent="space-between"
        spacing={2}
        mb={3}
      >
        <BackHead
          title={t('patients.title') || 'Back to Patients'}
          handleBack={() => router.push(paths.dashboard.patients.root)}
          sx={{ mb: 0 }}
        />

        <Stack direction="row" spacing={1.5} alignItems="center">
          {haveAccessPatients('edit') && (
            <Button
              variant="contained"
              color="primary"
              startIcon={<Iconify icon="solar:pen-bold" width={16} />}
              onClick={() => details.setOpenEditPatient(true)}
              sx={{ px: 2 }}
            >
              {t('patients.actions.edit') || 'Edit Patient'}
            </Button>
          )}
        </Stack>
      </Stack>

      {/* 2. Patient Profile Card */}
      <PatientDetailsCard
        patient={patient}
        branchName={details.branchName}
        age={details.age}
        createdByName={details.createdByName}
        formatDate={details.formatDate}
      />

      {/* 3. Clinical History & Financial Statement Tabbed Section */}
      {(details.canViewMedicalRecords || details.canViewPrescriptions || details.canViewStatement) && (
        <Card sx={{ ...mainCardStyle, p: { xs: 2, md: 3 }, mb: 4 }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={2}
            mb={3}
          >
            <Tabs
              value={details.currentTab}
              onChange={(e, val) => details.setCurrentTab(val)}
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
              {details.canViewMedicalRecords && (
                <Tab
                  value={0}
                  icon={<Iconify icon="solar:clipboard-medical-bold" width={20} />}
                  iconPosition="start"
                  label={
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <span>{t('medical_records.title') || 'Medical Records'}</span>
                      <Chip
                        size="small"
                        label={details.records.length}
                        variant={details.currentTab === 0 ? 'filled' : 'soft'}
                        color={details.currentTab === 0 ? 'primary' : 'default'}
                        sx={{ height: 20, fontSize: 11, fontWeight: 700 }}
                      />
                    </Stack>
                  }
                />
              )}
              {details.canViewPrescriptions && (
                <Tab
                  value={1}
                  icon={<Iconify icon="solar:document-medicine-bold" width={20} />}
                  iconPosition="start"
                  label={
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <span>{t('prescriptions.title') || 'Prescriptions'}</span>
                      <Chip
                        size="small"
                        label={details.prescriptions.length}
                        variant={details.currentTab === 1 ? 'filled' : 'soft'}
                        color={details.currentTab === 1 ? 'primary' : 'default'}
                        sx={{ height: 20, fontSize: 11, fontWeight: 700 }}
                      />
                    </Stack>
                  }
                />
              )}
              {details.canViewStatement && (
                <Tab
                  value={2}
                  icon={<Iconify icon="solar:wallet-money-bold" width={20} />}
                  iconPosition="start"
                  label={
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <span>{t('patients.statement.tabTitle') || 'Account Statement'}</span>
                      <Chip
                        size="small"
                        label={details.statementTransactions.length}
                        variant={details.currentTab === 2 ? 'filled' : 'soft'}
                        color={details.currentTab === 2 ? 'primary' : 'default'}
                        sx={{ height: 20, fontSize: 11, fontWeight: 700 }}
                      />
                    </Stack>
                  }
                />
              )}
            </Tabs>

            <Box>
              {details.currentTab === 0 && details.canViewMedicalRecords && haveAccessMedicalRecords('create') && (
                <Button
                  variant="outlined"
                  color="primary"
                  startIcon={<Iconify icon="line-md:plus" width={14} />}
                  onClick={details.handleCreateRecord}
                  size="small"
                >
                  {t('medical_records.new_record') || 'Add Medical Record'}
                </Button>
              )}
              {details.currentTab === 1 && details.canViewPrescriptions && haveAccessPrescriptions('create') && (
                <Button
                  variant="outlined"
                  color="primary"
                  startIcon={<Iconify icon="line-md:plus" width={14} />}
                  onClick={details.handleCreatePrescription}
                  size="small"
                >
                  {t('prescriptions.new_prescription') || 'Add Prescription'}
                </Button>
              )}
            </Box>
          </Stack>

          <Divider sx={{ mb: 3 }} />

          {/* Tab Content */}
          {details.currentTab === 0 && details.canViewMedicalRecords && (
            <PatientMedicalRecordsTab
              records={details.records}
              isLoading={details.isLoadingRecords}
              onCreate={details.handleCreateRecord}
              onView={details.handleViewRecord}
              onEdit={details.handleEditRecord}
              onDelete={details.handleDeleteRecordConfirm}
              onRestore={details.handleRestoreRecord}
            />
          )}
          {details.currentTab === 1 && details.canViewPrescriptions && (
            <PatientPrescriptionsTab
              prescriptions={details.prescriptions}
              isLoading={details.isLoadingPrescriptions}
              onCreate={details.handleCreatePrescription}
              onView={details.handleViewPrescription}
              onEdit={details.handleEditPrescription}
              onDelete={details.handleDeletePrescriptionConfirm}
              onWhatsApp={details.handleOpenWhatsApp}
            />
          )}
          {details.currentTab === 2 && details.canViewStatement && (
            <PatientAccountStatementTab
              summary={details.statementSummary}
              transactions={details.statementTransactions}
              isLoading={details.isLoadingStatement}
              error={details.statementError}
            />
          )}
        </Card>
      )}

      {/* 4. Modals & Dialogs */}
      <PatientDetailsDialogs
        patient={patient}
        openEditPatient={details.openEditPatient}
        setOpenEditPatient={details.setOpenEditPatient}
        // Records
        recordModal={details.recordModal}
        setRecordModal={details.setRecordModal}
        recordConfirm={details.recordConfirm}
        setRecordConfirm={details.setRecordConfirm}
        recordLoading={details.recordLoading}
        handleDeleteRecord={details.handleDeleteRecord}
        handleRestoreRecord={details.handleRestoreRecord}
        // Prescriptions
        prescriptionModal={details.prescriptionModal}
        setPrescriptionModal={details.setPrescriptionModal}
        prescriptionConfirm={details.prescriptionConfirm}
        setPrescriptionConfirm={details.setPrescriptionConfirm}
        prescriptionLoading={details.prescriptionLoading}
        handleDeletePrescription={details.handleDeletePrescription}
        whatsAppDialog={details.whatsAppDialog}
        setWhatsAppDialog={details.setWhatsAppDialog}
        handleOpenWhatsApp={details.handleOpenWhatsApp}
      />
    </Container>
  );
}

PatientDetailsView.propTypes = {
  id: PropTypes.string.isRequired,
};
