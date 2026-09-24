import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { mainCardStyle } from 'src/shared';

import Iconify from 'src/components/iconify';

import useDoctorCard from '../../hooks/use-doctor-card';
import DoctorDropdownActions from '../../doctor-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

const DoctorCard = ({ row, onEdit, onViewDetails, onDelete }) => {
  const { haveAccess } = usePermission('doctors');
  const canViewDetails = haveAccess('viewDetails');

  const {
    t,
    name,
    branchName,
    specialty,
    email,
    phone,
    consultationFee,
    followUpFee,
    workingDays,
    workingHours,
    isActive,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useDoctorCard({ row });

  return (
    <Box
      onContextMenu={handleContextMenu}
      sx={{
        ...mainCardStyle,
        height: '100%', // تثبيت الطول ليكون متساوي لجميع الكاردات في الصف
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between', // توزيع المحتوى لملء المساحة بالتساوي
      }}
      p={2}
    >
      <Box>
        {/* Header Section */}
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
          <Stack
            onClick={canViewDetails ? () => onViewDetails(row) : undefined}
            direction="row"
            spacing={1.5}
            sx={{ flex: 1, cursor: canViewDetails ? 'pointer' : 'default', minWidth: 0, alignItems: 'center' }}
          >
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: 1,
                bgcolor: 'primary.lighter',
                color: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Iconify icon="healthicons:doctor" width={24} />
            </Box>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                  {name}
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
                    height: 20,
                    fontSize: '0.7rem',
                    color: isActive !== false ? 'success.main' : 'error.main',
                    bgcolor: isActive !== false ? 'success.light' : 'error.light',
                    flexShrink: 0,
                  }}
                />
              </Stack>
              <Typography
                variant="body2"
                sx={{
                  color: 'secondary.main',
                }}
                noWrap
              >
                {specialty} {branchName !== '-' && `• ${branchName}`}
              </Typography>
            </Box>
          </Stack>

          <Box sx={{ flexShrink: 0 }}>
            <DoctorDropdownActions
              data-action="dropdown"
              {...{
                row,
                onEdit,
                onViewDetails,
                onDelete,
                anchorEl,
                mousePos,
                handleIconClick,
                handleClose,
              }}
            />
          </Box>
        </Stack>

        {/* Body Details Section */}
        <Stack spacing={1} mt={2}>
          {phone && (
            <Stack
              direction="row"
              alignItems="center"
              spacing={0.5}
              component="a"
              href={`tel:${phone}`}
              sx={{ textDecoration: 'none' }}
            >
              <Iconify icon="solar:phone-linear" width={15} color="text.secondary" sx={{ flexShrink: 0 }} />
              <Typography variant="body2" color="textSecondary" noWrap>
                {phone}
              </Typography>
            </Stack>
          )}

          {email && (
            <Stack
              direction="row"
              alignItems="center"
              spacing={0.5}
              component="a"
              href={`mailto:${email}`}
              sx={{ textDecoration: 'none' }}
            >
              <Iconify icon="solar:letter-linear" width={15} color="text.secondary" sx={{ flexShrink: 0 }} />
              <Typography variant="body2" color="textSecondary" noWrap>
                {email}
              </Typography>
            </Stack>
          )}

          <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap">
            <Iconify icon="solar:tag-price-linear" width={15} color="text.secondary" sx={{ flexShrink: 0 }} />
            <Typography variant="body2" color="textSecondary">
              {t('doctors.table.consultation_fee')}:{' '}
              <Box component="span" fontWeight={600} color="text.primary">
                {consultationFee !== undefined && consultationFee !== null
                  ? `${consultationFee} EGP`
                  : '0 EGP'}
              </Box>
            </Typography>
            {followUpFee !== undefined && followUpFee !== null && (
              <Typography variant="caption" color="text.secondary">
                ({t('doctors.table.follow_up_fee')}: {followUpFee} EGP)
              </Typography>
            )}
          </Stack>

          {workingHours !== '-' && (
            <Stack direction="row" alignItems="center" spacing={0.5}>
              <Iconify icon="solar:clock-circle-linear" width={15} color="text.secondary" sx={{ flexShrink: 0 }} />
              <Typography variant="body2" color="textSecondary" noWrap>
                {workingHours}
              </Typography>
            </Stack>
          )}
        </Stack>
      </Box>

      {/* Footer Working Days */}
      {Array.isArray(workingDays) && workingDays.length > 0 && (
        <Stack direction="row" spacing={0.5} flexWrap="wrap" mt={1.5}>
          {workingDays.map((day) => (
            <Chip
              key={day}
              label={t(`doctors.days.${day}`) || day}
              size="small"
              variant="outlined"
              sx={{ textTransform: 'capitalize', my: 0.25 }}
            />
          ))}
        </Stack>
      )}
    </Box>
  );
};

DoctorCard.propTypes = {
  row: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default DoctorCard;