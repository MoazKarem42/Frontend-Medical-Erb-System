import dayjs from 'dayjs';
import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

export default function PrescriptionDetailsInfoPopup({ handleClose, open, data = {}, onWhatsApp }) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();

  const {
    _id,
    id,
    patient,
    doctor,
    branch,
    prescriptionDate,
    medicines = [],
    createdAt,
    updatedAt,
  } = data;

  const patientName =
    typeof patient === 'object' && patient !== null ? patient.name : patient || '-';
  const patientPhone =
    typeof patient === 'object' && patient !== null ? patient.phone : '';
  const patientPhoto =
    typeof patient === 'object' && patient !== null ? patient.photo : null;

  const doctorName =
    typeof doctor === 'object' && doctor !== null ? doctor.name : doctor || '-';
  const doctorSpecialty =
    typeof doctor === 'object' && doctor !== null ? doctor.specialty : '';

  const branchName =
    typeof branch === 'object' && branch !== null ? branch.name : branch || '-';

  const dateValue = prescriptionDate || createdAt;
  const formattedDate =
    dateValue && dayjs(dateValue).isValid() ? dayjs(dateValue).format('DD MMMM YYYY') : '-';

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  };

  const handleDownloadPdf = async () => {
    try {
      const [{ pdf }, { saveAs }, { default: PrescriptionPDF }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('file-saver'),
        import('./prescription-pdf'),
      ]);

      const blob = await pdf(<PrescriptionPDF prescription={data} />).toBlob();
      const safeName = String(patientName).replace(/[^a-zA-Z0-9_\u0600-\u06FF]/g, '_');
      saveAs(blob, `Prescription_${safeName}_${_id || id || 'details'}.pdf`);
      enqueueSnackbar(t('prescriptions.toast.pdf_generated_toast'));
    } catch (err) {
      console.error('Failed to generate PDF:', err);
      enqueueSnackbar(t('common.toast_err'), { variant: 'error' });
    }
  };

  return (
    <PopupModal
      width="large"
      title={t('prescriptions.details.title') || 'Prescription Details'}
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={2.5}>
        {/* Header Section */}
        <Stack spacing={2} direction="row" alignItems="center">
          <Avatar
            src={typeof patientPhoto === 'string' ? patientPhoto : undefined}
            alt={patientName}
            sx={{
              width: 56,
              height: 56,
              borderRadius: 2,
              bgcolor: 'primary.lighter',
              color: 'primary.main',
            }}
          >
            <Iconify icon="healthicons:rx" width={32} />
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography variant="h6">{patientName}</Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {patientPhone} {branchName !== '-' && `• ${branchName}`}
            </Typography>
          </Box>
        </Stack>

        <Divider />

        {/* Detailed Information */}
        <Stack spacing={1.5}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('prescriptions.details.doctor')}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {doctorName} {doctorSpecialty && `(${doctorSpecialty})`}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('prescriptions.details.branch')}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {branchName}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('prescriptions.details.date')}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formattedDate}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('prescriptions.details.created_at')}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(createdAt)}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('prescriptions.details.updated_at')}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(updatedAt)}
            </Typography>
          </Stack>
        </Stack>

        {/* Prescribed Medicines Table */}
        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1.5 }}>
            {t('prescriptions.details.medicines')} ({medicines.length})
          </Typography>

          <Card variant="outlined">
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ width: 48 }}>#</TableCell>
                    <TableCell>{t('prescriptions.details.medicine_name')}</TableCell>
                    <TableCell align="right">{t('prescriptions.details.times_per_day')}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {medicines.map((med, index) => (
                    <TableRow key={index}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{med.medicineName || '-'}</TableCell>
                      <TableCell align="right">
                        {t('prescriptions.details.times_daily', { count: med.timesPerDay || 1 })}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Box>

        {/* Action Buttons */}
        <Stack direction="row" spacing={1.5} justifyContent="flex-end" sx={{ pt: 2 }}>
          <Button
            variant="outlined"
            color="info"
            startIcon={<Iconify icon="solar:document-medicine-bold" />}
            onClick={handleDownloadPdf}
          >
            {t('prescriptions.actions.download_pdf')}
          </Button>

          {onWhatsApp && (
            <Button
              variant="outlined"
              color="success"
              startIcon={<Iconify icon="logos:whatsapp-icon" />}
              onClick={() => {
                handleClose();
                onWhatsApp(data);
              }}
            >
              {t('prescriptions.actions.send_whatsapp')}
            </Button>
          )}

          <Button variant="contained" onClick={handleClose}>
            {t('common.cancel')}
          </Button>
        </Stack>
      </Stack>
    </PopupModal>
  );
}

PrescriptionDetailsInfoPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onWhatsApp: PropTypes.func,
};
