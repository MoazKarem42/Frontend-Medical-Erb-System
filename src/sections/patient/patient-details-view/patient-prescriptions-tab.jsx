import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import Button from '@mui/material/Button';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import EmptyContent from 'src/components/empty-content';
import { LoadingScreen } from 'src/components/loading-screen';

import PrescriptionCard from 'src/sections/prescription/view/prescriptions-grid-view/prescription-card';

export default function PatientPrescriptionsTab({
  prescriptions,
  isLoading,
  onCreate,
  onView,
  onEdit,
  onDelete,
  onWhatsApp,
}) {
  const { t } = useTranslate();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (prescriptions.length === 0) {
    return (
      <EmptyContent
        filled
        title={t('prescriptions.not_found') || 'No prescriptions found'}
        description={
          t('patients.details.no_prescriptions_desc') ||
          'No prescriptions have been issued for this patient yet.'
        }
        action={
          <Button
            variant="contained"
            startIcon={<Iconify icon="line-md:plus" width={14} />}
            onClick={onCreate}
            sx={{ mt: 1.5 }}
          >
            {t('prescriptions.new_prescription') || 'Add Prescription'}
          </Button>
        }
        sx={{ py: 6 }}
      />
    );
  }

  return (
    <Grid container spacing={2.5}>
      {prescriptions.map((prescription) => (
        <Grid key={prescription._id || prescription.id} size={{ xs: 12, md: 6, lg: 4 }}>
          <PrescriptionCard
            row={prescription}
            onViewDetails={onView}
            onEdit={onEdit}
            onDelete={onDelete}
            onWhatsApp={onWhatsApp}
          />
        </Grid>
      ))}
    </Grid>
  );
}

PatientPrescriptionsTab.propTypes = {
  prescriptions: PropTypes.array.isRequired,
  isLoading: PropTypes.bool,
  onCreate: PropTypes.func.isRequired,
  onView: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onWhatsApp: PropTypes.func.isRequired,
};
