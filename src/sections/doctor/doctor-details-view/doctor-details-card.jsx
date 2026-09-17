import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { useTranslate } from 'src/locales';
import { mainCardStyle } from 'src/shared';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function DoctorDetailsCard({
  doctor,
  branchName,
  workingHours,
  formatDate,
  formatDateTime,
}) {
  const { t } = useTranslate();
  const theme = useTheme();

  if (!doctor) return null;

  const {
    name,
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
    isActive,
    createdAt,
    updatedAt,
  } = doctor;

  return (
    <Card sx={{ ...mainCardStyle, p: { xs: 2.5, md: 3.5 }, mb: 3 }}>
      {/* 1. Header Profile Banner */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        justifyContent="space-between"
        spacing={2.5}
      >
        <Stack direction="row" spacing={2.5} alignItems="center">
          <Box
            sx={{
              width: { xs: 60, md: 76 },
              height: { xs: 60, md: 76 },
              borderRadius: 2,
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
            }}
          >
            <Iconify icon="healthicons:doctor" width={42} />
          </Box>

          <Box>
            <Stack direction="row" alignItems="center" spacing={1.5} flexWrap="wrap">
              <Typography variant="h5" fontWeight={700}>
                {name || 'N/A'}
              </Typography>

              <Chip
                label={
                  isActive !== false
                    ? t('doctors.status.active') || 'Active'
                    : t('doctors.status.inactive') || 'Inactive'
                }
                size="small"
                variant="soft"
                sx={{
                  fontWeight: 700,
                  fontSize: 12,
                  color: isActive !== false ? 'success.main' : 'error.main',
                  bgcolor: isActive !== false ? 'success.light' : 'error.light',
                }}
              />
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1} mt={0.5} flexWrap="wrap">
              {specialty && (
                <Chip
                  label={specialty}
                  size="small"
                  variant="soft"
                  sx={{
                    color: 'secondary.main',
                    bgcolor: 'secondary.light',
                    fontWeight: 600,
                  }}
                />
              )}

              {branchName && branchName !== '-' && (
                <Stack direction="row" alignItems="center" spacing={0.5} sx={{ color: 'text.secondary' }}>
                  <Iconify icon="solar:hospital-line-duotone" width={16} />
                  <Typography variant="body2" fontWeight={500}>
                    {branchName}
                  </Typography>
                </Stack>
              )}
            </Stack>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center">
          {gender && (
            <Chip
              icon={<Iconify icon={gender === 'female' ? 'solar:user-rounded-bold' : 'solar:user-bold'} width={14} />}
              label={t(`doctors.form.${gender}`) || gender}
              size="small"
              variant="outlined"
              sx={{ textTransform: 'capitalize', fontWeight: 600 }}
            />
          )}
        </Stack>
      </Stack>

      <Divider sx={{ my: 3 }} />

      {/* 2. Key Metrics & Schedule Highlights */}
     <Grid container spacing={2} sx={{ mb: 3, alignItems: 'stretch' }}>
        {/* Consultation Fee */}
        <Grid item xs={12} sm={6} md={3}>
          <Box
            sx={{
              p: 2,
              borderRadius: 1.5,
              bgcolor: alpha(theme.palette.primary.main, 0.05),
              border: `1px solid ${alpha(theme.palette.primary.main, 0.15)}`,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
              <Iconify icon="solar:wallet-money-bold-duotone" width={20} sx={{ color: 'primary.main' }} />
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                {t('doctors.details.consultation_fee') || 'Consultation Fee'}
              </Typography>
            </Stack>
            <Typography variant="h6" fontWeight={700} color="primary.main">
              {consultationFee !== undefined && consultationFee !== null ? `${consultationFee} EGP` : '0 EGP'}
            </Typography>
          </Box>
        </Grid>

        {/* Follow-up Fee */}
        <Grid item xs={12} sm={6} md={3}>
          <Box
            sx={{
              p: 2,
              borderRadius: 1.5,
              bgcolor: alpha(theme.palette.info.main, 0.05),
              border: `1px solid ${alpha(theme.palette.info.main, 0.15)}`,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
              <Iconify icon="solar:bill-check-bold-duotone" width={20} sx={{ color: 'info.main' }} />
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                {t('doctors.details.follow_up_fee') || 'Follow-Up Fee'}
              </Typography>
            </Stack>
            <Typography variant="h6" fontWeight={700} color="info.main">
              {followUpFee !== undefined && followUpFee !== null ? `${followUpFee} EGP` : '0 EGP'}
            </Typography>
          </Box>
        </Grid>

        {/* Working Hours */}
        <Grid item xs={12} sm={6} md={3}>
          <Box
            sx={{
              p: 2,
              borderRadius: 1.5,
              bgcolor: alpha(theme.palette.warning.main, 0.05),
              border: `1px solid ${alpha(theme.palette.warning.main, 0.15)}`,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
              <Iconify icon="solar:clock-circle-bold-duotone" width={20} sx={{ color: 'warning.main' }} />
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                {t('doctors.details.working_hours') || 'Working Hours'}
              </Typography>
            </Stack>
            <Typography variant="subtitle2" fontWeight={700} noWrap>
              {workingHours}
            </Typography>
          </Box>
        </Grid>

        {/* Working Days */}
        <Grid item xs={12} sm={6} md={3}>
          <Box
            sx={{
              p: 2,
              borderRadius: 1.5,
              bgcolor: 'background.neutral',
              border: `1px solid ${theme.palette.divider}`,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1} mb={0.75}>
              <Iconify icon="solar:calendar-bold-duotone" width={20} sx={{ color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                {t('doctors.details.working_days') || 'Working Days'}
              </Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} flexWrap="wrap" gap={0.5}>
              {Array.isArray(workingDays) && workingDays.length > 0 ? (
                workingDays.map((day) => (
                  <Chip
                    key={day}
                    label={t(`doctors.days.${day}`) || day}
                    size="small"
                    variant="soft"
                    sx={{ textTransform: 'capitalize', fontSize: 11, height: 20 }}
                  />
                ))
              ) : (
                <Typography variant="body2" color="text.secondary">
                  -
                </Typography>
              )}
            </Stack>
          </Box>
        </Grid>
      </Grid>

      {/* 3. Detailed Contact & Professional Info Grid */}
      <Grid container spacing={3}>
        {/* Contact Info Column */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary" mb={1.5} textTransform="uppercase" letterSpacing={0.5}>
            {t('doctors.details.contact_info') || 'Contact Information'}
          </Typography>

          <Stack spacing={1.5}>
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Iconify icon="solar:phone-calling-bold-duotone" width={20} sx={{ color: 'primary.main', flexShrink: 0 }} />
              <Typography variant="body2" color="text.secondary" sx={{ minWidth: 80 }}>
                {t('doctors.details.phone') || 'Phone'}:
              </Typography>
              {phone ? (
                <Typography
                  variant="body2"
                  fontWeight={600}
                  component="a"
                  href={`tel:${phone}`}
                  sx={{ textDecoration: 'none', color: 'text.primary', '&:hover': { color: 'primary.main' } }}
                >
                  {phone}
                </Typography>
              ) : (
                <Typography variant="body2" color="text.disabled">
                  -
                </Typography>
              )}
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Iconify icon="solar:letter-bold-duotone" width={20} sx={{ color: 'primary.main', flexShrink: 0 }} />
              <Typography variant="body2" color="text.secondary" sx={{ minWidth: 80 }}>
                {t('doctors.details.email') || 'Email'}:
              </Typography>
              {email ? (
                <Typography
                  variant="body2"
                  fontWeight={600}
                  component="a"
                  href={`mailto:${email}`}
                  sx={{ textDecoration: 'none', color: 'text.primary', '&:hover': { color: 'primary.main' } }}
                >
                  {email}
                </Typography>
              ) : (
                <Typography variant="body2" color="text.disabled">
                  -
                </Typography>
              )}
            </Stack>

            {address && (
              <Stack direction="row" alignItems="center" spacing={1.5}>
                <Iconify icon="solar:map-point-bold-duotone" width={20} sx={{ color: 'primary.main', flexShrink: 0 }} />
                <Typography variant="body2" color="text.secondary" sx={{ minWidth: 80 }}>
                  {t('doctors.details.address') || 'Address'}:
                </Typography>
                <Typography variant="body2" fontWeight={500}>
                  {address}
                </Typography>
              </Stack>
            )}
          </Stack>
        </Grid>

        {/* Professional & Personal Info Column */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle2" color="text.secondary" mb={1.5} textTransform="uppercase" letterSpacing={0.5}>
            {t('doctors.details.professional_info') || 'Professional & Personal Details'}
          </Typography>

          <Stack spacing={1.5}>
            {qualification && (
              <Stack direction="row" alignItems="center" spacing={1.5}>
                <Iconify icon="solar:diploma-verified-bold-duotone" width={20} sx={{ color: 'secondary.main', flexShrink: 0 }} />
                <Typography variant="body2" color="text.secondary" sx={{ minWidth: 100 }}>
                  {t('doctors.details.qualification') || 'Qualification'}:
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {qualification}
                </Typography>
              </Stack>
            )}

            {licenseNumber && (
              <Stack direction="row" alignItems="center" spacing={1.5}>
                <Iconify icon="solar:card-2-bold-duotone" width={20} sx={{ color: 'secondary.main', flexShrink: 0 }} />
                <Typography variant="body2" color="text.secondary" sx={{ minWidth: 100 }}>
                  {t('doctors.details.license_number') || 'License No.'}:
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {licenseNumber}
                </Typography>
              </Stack>
            )}

            {dateOfBirth && (
              <Stack direction="row" alignItems="center" spacing={1.5}>
                <Iconify icon="solar:cake-bold-duotone" width={20} sx={{ color: 'secondary.main', flexShrink: 0 }} />
                <Typography variant="body2" color="text.secondary" sx={{ minWidth: 100 }}>
                  {t('doctors.details.date_of_birth') || 'Date of Birth'}:
                </Typography>
                <Typography variant="body2" fontWeight={500}>
                  {formatDate(dateOfBirth)}
                </Typography>
              </Stack>
            )}
          </Stack>
        </Grid>
      </Grid>

      {/* 4. Bio Section */}
      {bio && (
        <Box sx={{ mt: 3, p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
          <Typography variant="caption" color="text.secondary" fontWeight={700} display="block" mb={0.5}>
            {t('doctors.details.bio') || 'About / Biography'}
          </Typography>
          <Typography variant="body2" sx={{ fontStyle: 'italic', lineHeight: 1.6 }}>
            &ldquo;{bio}&rdquo;
          </Typography>
        </Box>
      )}

      {/* 5. Footer Metadata */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={1}
        sx={{ mt: 3, pt: 2, borderTop: `1px solid ${theme.palette.divider}` }}
      >
        <Typography variant="caption" color="text.disabled">
          {t('doctors.details.created_at') || 'Created At'}: {formatDateTime(createdAt)}
        </Typography>

        {updatedAt && (
          <Typography variant="caption" color="text.disabled">
            {t('doctors.details.updated_at') || 'Updated At'}: {formatDateTime(updatedAt)}
          </Typography>
        )}
      </Stack>
    </Card>
  );
}

DoctorDetailsCard.propTypes = {
  doctor: PropTypes.object.isRequired,
  branchName: PropTypes.string,
  workingHours: PropTypes.string,
  formatDate: PropTypes.func.isRequired,
  formatDateTime: PropTypes.func.isRequired,
};
