// import from mui
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// import from components
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

export default function BranchDetailsInfoPopup({ handleClose, open, data = {} }) {
  const { t } = useTranslate();
  const {
    name,
    clinic,
    email,
    phone,
    address,
    workingDays,
    workStartTime,
    workEndTime,
    createdAt,
    updatedAt,
  } = data;

  const clinicName = typeof clinic === 'object' && clinic !== null ? clinic.name : clinic || '-';

  const workingHours =
    workStartTime && workEndTime
      ? `${workStartTime} - ${workEndTime}`
      : workStartTime || workEndTime || '-';

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  };

  return (
    <PopupModal
      width="large"
      title={t('branches.details.title') || 'Branch Details'}
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={2.5}>
        {/* Header Section */}
        <Stack spacing={2} direction="row" alignItems="center">
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: 1.5,
              bgcolor: 'primary.lighter',
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Iconify icon="fluent:branch-16-filled" width={32} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6">{name || 'N/A'}</Typography>
            <Typography variant="body2" color="text.secondary">
              {clinicName}
            </Typography>
          </Box>
        </Stack>

        <Divider />

        {/* Detailed Information List */}
        <Stack spacing={1.5}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('branches.details.clinic') || 'Clinic'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {clinicName}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('branches.details.phone') || 'Phone'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {phone || '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('branches.details.email') || 'Email'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {email || '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('branches.details.address') || 'Address'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {address || '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('branches.details.working_hours') || 'Working Hours'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {workingHours}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" color="text.secondary">
              {t('branches.details.working_days') || 'Working Days'}:
            </Typography>
            <Stack direction="row" spacing={0.5} flexWrap="wrap" justifyContent="flex-end">
              {Array.isArray(workingDays) && workingDays.length > 0 ? (
                workingDays.map((day) => (
                  <Chip
                    key={day}
                    label={t(`branches.days.${day}`) || day}
                    size="small"
                    variant="outlined"
                    sx={{ textTransform: 'capitalize' }}
                  />
                ))
              ) : (
                <Typography variant="body2" fontWeight={500}>
                  -
                </Typography>
              )}
            </Stack>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('branches.details.created_at') || 'Created At'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(createdAt)}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between" mb={3}>
            <Typography variant="body2" color="text.secondary">
              {t('branches.details.updated_at') || 'Updated At'}:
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
