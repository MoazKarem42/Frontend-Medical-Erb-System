import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import Button from '@mui/material/Button';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import EmptyContent from 'src/components/empty-content';
import { LoadingScreen } from 'src/components/loading-screen';

import MedicalRecordCard from 'src/sections/medical-record/view/medical-records-grid-view/medical-record-card';

export default function PatientMedicalRecordsTab({
  records,
  isLoading,
  onCreate,
  onView,
  onEdit,
  onDelete,
  onRestore,
}) {
  const { t } = useTranslate();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (records.length === 0) {
    return (
      <EmptyContent
        filled
        title={t('medical_records.not_found') || 'No medical records found'}
        description={
          t('patients.details.no_records_desc') ||
          'No medical records have been created for this patient yet.'
        }
        action={
          <Button
            variant="contained"
            startIcon={<Iconify icon="line-md:plus" width={14} />}
            onClick={onCreate}
            sx={{ mt: 1.5 }}
          >
            {t('medical_records.new_record') || 'Add Medical Record'}
          </Button>
        }
        sx={{ py: 6 }}
      />
    );
  }

  return (
    <Grid container spacing={2.5}>
      {records.map((record) => (
        <Grid key={record._id || record.id} size={{ xs: 12, md: 6, lg: 4 }}>
          <MedicalRecordCard
            row={record}
            onViewDetails={onView}
            onEdit={onEdit}
            onDelete={onDelete}
            onRestore={onRestore}
          />
        </Grid>
      ))}
    </Grid>
  );
}

PatientMedicalRecordsTab.propTypes = {
  records: PropTypes.array.isRequired,
  isLoading: PropTypes.bool,
  onCreate: PropTypes.func.isRequired,
  onView: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onRestore: PropTypes.func.isRequired,
};
