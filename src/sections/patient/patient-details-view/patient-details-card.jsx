import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid2';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { mainCardStyle } from 'src/shared';
import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';

export default function PatientDetailsCard({ patient, branchName, age, createdByName, formatDate }) {
  const { t } = useTranslate();
  const theme = useTheme();

  return (
    <Card
      sx={{
        ...mainCardStyle,
        p: { xs: 2.5, md: 3.5 },
        mb: 4,
        position: 'relative',
        overflow: 'hidden',
        border: (tTheme) => `1px solid ${alpha(tTheme.palette.grey[500], 0.12)}`,
      }}
    >
      {/* Profile Header: Avatar, Name, Branch, Badges */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2.5}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
      >
        <Avatar
          src={typeof patient.photo === 'string' ? patient.photo : undefined}
          alt={patient.name}
          sx={{
            width: { xs: 64, sm: 76 },
            height: { xs: 64, sm: 76 },
            borderRadius: 2,
            bgcolor: 'primary.lighter',
            color: 'primary.main',
            boxShadow: (themeShadow) => themeShadow.customShadows.z8,
            border: (tTheme) => `2px solid ${tTheme.palette.background.paper}`,
          }}
        >
          <Iconify icon="solar:users-group-rounded-bold" width={38} />
        </Avatar>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Stack direction="row" alignItems="center" spacing={1.5} flexWrap="wrap" mb={0.75}>
            <Typography variant="h4" fontWeight={700} noWrap>
              {patient.name || 'N/A'}
            </Typography>
            {patient.gender && (
              <Chip
                label={t(`patients.gender.${patient.gender}`) || patient.gender}
                size="small"
                variant="soft"
                sx={{
                  textTransform: 'capitalize',
                  fontWeight: 600,
                  color: patient.gender === 'male' ? 'info.main' : 'secondary.main',
                  bgcolor: patient.gender === 'male' ? 'info.light' : 'secondary.light',
                }}
              />
            )}
            {patient.maritalStatus && (
              <Chip
                label={t(`patients.marital_status.${patient.maritalStatus}`) || patient.maritalStatus}
                size="small"
                variant="outlined"
                sx={{ textTransform: 'capitalize', fontWeight: 500 }}
              />
            )}
          </Stack>

          <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Iconify icon="solar:buildings-bold" width={16} color="text.secondary" />
            <span>{branchName}</span>
            {age !== '-' && (
              <>
                <span>•</span>
                <span>{age}</span>
              </>
            )}
          </Typography>
        </Box>
      </Stack>

      <Divider sx={{ my: 3 }} />

      {/* Detailed Information Grid */}
      <Grid container spacing={2.5}>
        {/* Phone */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: alpha(theme.palette.primary.main, 0.08),
                color: 'primary.main',
              }}
            >
              <Iconify icon="solar:phone-bold" width={20} />
            </Box>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={500}>
                {t('patients.details.phone') || 'Phone'}
              </Typography>
              {patient.phone ? (
                <Typography
                  variant="body2"
                  fontWeight={600}
                  component="a"
                  href={`tel:${patient.phone}`}
                  sx={{
                    display: 'block',
                    textDecoration: 'none',
                    color: 'text.primary',
                    '&:hover': { color: 'primary.main' },
                  }}
                  noWrap
                >
                  {patient.phone}
                </Typography>
              ) : (
                <Typography variant="body2" color="text.disabled">-</Typography>
              )}
            </Box>
          </Stack>
        </Grid>

        {/* Email */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: alpha(theme.palette.info.main, 0.08),
                color: 'info.main',
              }}
            >
              <Iconify icon="solar:letter-bold" width={20} />
            </Box>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={500}>
                {t('patients.details.email') || 'Email'}
              </Typography>
              {patient.email ? (
                <Typography
                  variant="body2"
                  fontWeight={600}
                  component="a"
                  href={`mailto:${patient.email}`}
                  sx={{
                    display: 'block',
                    textDecoration: 'none',
                    color: 'text.primary',
                    '&:hover': { color: 'info.main' },
                  }}
                  noWrap
                >
                  {patient.email}
                </Typography>
              ) : (
                <Typography variant="body2" color="text.disabled">-</Typography>
              )}
            </Box>
          </Stack>
        </Grid>

        {/* National ID */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: alpha(theme.palette.warning.main, 0.08),
                color: 'warning.main',
              }}
            >
              <Iconify icon="solar:card-2-bold" width={20} />
            </Box>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={500}>
                {t('patients.details.national_id') || 'National ID'}
              </Typography>
              <Typography variant="body2" fontWeight={600} noWrap>
                {patient.nationalId || '-'}
              </Typography>
            </Box>
          </Stack>
        </Grid>

        {/* Date of Birth */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: alpha(theme.palette.success.main, 0.08),
                color: 'success.main',
              }}
            >
              <Iconify icon="solar:calendar-date-bold" width={20} />
            </Box>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={500}>
                {t('patients.details.date_of_birth') || 'Date of Birth'}
              </Typography>
              <Typography variant="body2" fontWeight={600} noWrap>
                {patient.dateOfBirth
                  ? `${new Date(patient.dateOfBirth).toLocaleDateString()} (${age})`
                  : '-'}
              </Typography>
            </Box>
          </Stack>
        </Grid>

        {/* Address */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: alpha(theme.palette.secondary.main, 0.08),
                color: 'secondary.main',
              }}
            >
              <Iconify icon="solar:map-point-bold" width={20} />
            </Box>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={500}>
                {t('patients.details.address') || 'Address'}
              </Typography>
              <Typography variant="body2" fontWeight={600} noWrap>
                {patient.address || '-'}
              </Typography>
            </Box>
          </Stack>
        </Grid>

        {/* Branch */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: alpha(theme.palette.error.main, 0.08),
                color: 'error.main',
              }}
            >
              <Iconify icon="solar:buildings-bold" width={20} />
            </Box>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={500}>
                {t('patients.details.branch') || 'Branch'}
              </Typography>
              <Typography variant="body2" fontWeight={600} noWrap>
                {branchName}
              </Typography>
            </Box>
          </Stack>
        </Grid>
      </Grid>

      {/* Notes Section (if available) */}
      {patient.notes && (
        <Box
          sx={{
            mt: 3,
            p: 2,
            borderRadius: 1.5,
            bgcolor: (tTheme) => alpha(tTheme.palette.grey[500], 0.08),
            borderLeft: (tTheme) => `4px solid ${tTheme.palette.primary.main}`,
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
            <Iconify icon="solar:notes-bold" width={18} color="primary.main" />
            <Typography variant="subtitle2" fontWeight={600} color="primary.main">
              {t('patients.details.notes') || 'Notes'}
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'pre-line' }}>
            {patient.notes}
          </Typography>
        </Box>
      )}

      {/* Audit Metadata Footer */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={{ xs: 1, sm: 3 }}
        mt={3}
        pt={2}
        borderTop={(tTheme) => `1px dashed ${alpha(tTheme.palette.grey[500], 0.2)}`}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        justifyContent="flex-end"
      >
        <Typography variant="caption" color="text.disabled">
          {t('patients.details.created_by') || 'Created By'}: {createdByName}
        </Typography>
        <Typography variant="caption" color="text.disabled">
          {t('patients.details.created_at') || 'Created'}: {formatDate(patient.createdAt)}
        </Typography>
        {patient.updatedAt && (
          <Typography variant="caption" color="text.disabled">
            {t('patients.details.updated_at') || 'Updated'}: {formatDate(patient.updatedAt)}
          </Typography>
        )}
      </Stack>
    </Card>
  );
}

PatientDetailsCard.propTypes = {
  patient: PropTypes.object.isRequired,
  branchName: PropTypes.string,
  age: PropTypes.string,
  createdByName: PropTypes.string,
  formatDate: PropTypes.func.isRequired,
};