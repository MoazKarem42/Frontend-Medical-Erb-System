// import from mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
// import from components
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import Iconify from 'src/components/iconify';
import Image from 'src/components/image';
import Status from 'src/components/status/Status';
import { useTranslate } from 'src/locales';
// style file
import { clinicImageStyle } from './styles';

// ----------------------------------------------------------------------

function ClinicHeader({ logo, name }) {
  return logo ? (
    <Image src={logo} sx={clinicImageStyle} />
  ) : (
    <Iconify icon="solar:hospital-bold" sx={{ ...clinicImageStyle, color: 'text.secondary' }} />
  );
}

export default function ClinicDetailsInfoPopup({ handleClose, open, data = {} }) {
  const { t } = useTranslate();
  const { logo, name, email, phone, taxNumber, isActive, createdAt, updatedAt } = data;

  const statusLabel = isActive ? t('clinics.status.activated') : t('clinics.status.deactivated');

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  };

  return (
    <PopupModal
      width="large"
      title={t('clinics.details.title') || 'Clinic Details'}
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={2.5}>
        {/* Header Section */}
        <Stack spacing={2} direction="row" alignItems="center">
          <ClinicHeader logo={logo} name={name} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6">{name || 'N/A'}</Typography>
            <Status
              status={isActive ? 'Activated' : 'Deactivated'}
              labelStatus={statusLabel}
              sx={{ height: 24, px: 1, mt: 1 }}
            />
          </Box>
        </Stack>

        <Divider />

        {/* Detailed Information List */}
        <Stack spacing={1.5}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('clinics.form.email') || 'Email'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {email || '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('clinics.form.phone') || 'Phone'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {phone || '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('clinics.form.taxNumber') || 'Tax Number'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {taxNumber || '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('clinics.details.created_at') || 'Created At'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(createdAt)}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between" mb={3}>
            <Typography variant="body2" color="text.secondary">
              {t('clinics.details.updated_at') || 'Updated At'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(updatedAt)}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </PopupModal>
  );
}
