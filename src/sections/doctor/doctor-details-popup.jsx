import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

export default function DoctorDetailsInfoPopup({ handleClose, open, data = {} }) {
  const { t } = useTranslate();
  const {
    name,
    branch,
    specialty,
    email,
    phone,
    qualification,
    licenseNumber,
    gender,
    dateOfBirth,
    address,
    bio,
    consultationFee,
    followUpFee,
    workingDays,
    workStartTime,
    workEndTime,
    isActive,
    createdAt,
    updatedAt,
  } = data;

  const branchName = typeof branch === 'object' && branch !== null ? branch.name : branch || '-';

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
      title={t('doctors.details.title') || 'Doctor Details'}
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
            <Iconify icon="healthicons:doctor" width={32} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography variant="h6">{name || 'N/A'}</Typography>
              <Chip
                label={
                  isActive !== false
                    ? t('doctors.status.active') || 'Active'
                    : t('doctors.status.inactive') || 'Inactive'
                }
                size="small"
                color={isActive !== false ? 'success' : 'default'}
                variant="soft"
              />
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {specialty} {branchName !== '-' && `• ${branchName}`}
            </Typography>
          </Box>
        </Stack>

        <Divider />

        {/* Detailed Information List */}
        <Stack spacing={1.5}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('doctors.details.branch') || 'Branch'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {branchName}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('doctors.details.specialty') || 'Specialty'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {specialty || '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('doctors.details.phone') || 'Phone'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {phone || '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('doctors.details.email') || 'Email'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {email || '-'}
            </Typography>
          </Stack>

          {qualification && (
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('doctors.details.qualification') || 'Qualification'}:
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {qualification}
              </Typography>
            </Stack>
          )}

          {licenseNumber && (
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('doctors.details.license_number') || 'License Number'}:
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {licenseNumber}
              </Typography>
            </Stack>
          )}

          {gender && (
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('doctors.details.gender') || 'Gender'}:
              </Typography>
              <Typography variant="body2" fontWeight={500} sx={{ textTransform: 'capitalize' }}>
                {t(`doctors.form.${gender}`) || gender}
              </Typography>
            </Stack>
          )}

          {dateOfBirth && (
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('doctors.details.date_of_birth') || 'Date of Birth'}:
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {new Date(dateOfBirth).toLocaleDateString()}
              </Typography>
            </Stack>
          )}

          {address && (
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('doctors.details.address') || 'Address'}:
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {address}
              </Typography>
            </Stack>
          )}

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('doctors.details.consultation_fee') || 'Consultation Fee'}:
            </Typography>
            <Typography variant="body2" fontWeight={600} color="primary.main">
              {consultationFee !== undefined && consultationFee !== null ? `${consultationFee} EGP` : '0 EGP'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('doctors.details.follow_up_fee') || 'Follow-Up Fee'}:
            </Typography>
            <Typography variant="body2" fontWeight={600} color="text.secondary">
              {followUpFee !== undefined && followUpFee !== null ? `${followUpFee} EGP` : '0 EGP'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('doctors.details.working_hours') || 'Working Hours'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {workingHours}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" color="text.secondary">
              {t('doctors.details.working_days') || 'Working Days'}:
            </Typography>
            <Stack direction="row" spacing={0.5} flexWrap="wrap" justifyContent="flex-end">
              {Array.isArray(workingDays) && workingDays.length > 0 ? (
                workingDays.map((day) => (
                  <Chip
                    key={day}
                    label={t(`doctors.days.${day}`) || day}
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

          {bio && (
            <Stack spacing={0.5}>
              <Typography variant="body2" color="text.secondary">
                {t('doctors.details.bio') || 'Bio'}:
              </Typography>
              <Typography variant="body2" sx={{ bgcolor: 'background.neutral', p: 1.5, borderRadius: 1 }}>
                {bio}
              </Typography>
            </Stack>
          )}

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('doctors.details.created_at') || 'Created At'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(createdAt)}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between" mb={3}>
            <Typography variant="body2" color="text.secondary">
              {t('doctors.details.updated_at') || 'Updated At'}:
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

DoctorDetailsInfoPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
