import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

import { mainCardStyle } from 'src/shared';

import Iconify from 'src/components/iconify';
import usePatientCard from '../../hooks/use-patient-card';
import PatientDropdownActions from '../../patient-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

const PatientCard = ({ row, onEdit, onViewDetails, onDelete }) => {
  const { haveAccess } = usePermission('patients');
  const canViewDetails = haveAccess('viewDetails');

  const {
    t,
    name,
    branchName,
    phone,
    email,
    gender,
    age,
    maritalStatus,
    nationalId,
    photo,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = usePatientCard({ row });

  return (
    <Box
      onContextMenu={handleContextMenu}
      onClick={(e) => {
        if (
          !canViewDetails ||
          e.target.closest('[data-action="dropdown"]') ||
          e.target.closest('.MuiIconButton-root')
        ) {
          return;
        }
        onViewDetails(row);
      }}
      sx={{
        ...mainCardStyle,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: canViewDetails ? 'pointer' : 'default',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        ...(canViewDetails && {
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: (theme) => theme.customShadows.z8,
          },
        }),
      }}
      p={2}
    >
      <Box>
        {/* Header Section */}
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
          <Stack
            onClick={() => onViewDetails(row)}
            direction="row"
            spacing={1.5}
            sx={{ flex: 1, cursor: 'pointer', minWidth: 0, alignItems: 'center' }}
          >
            <Avatar
              src={typeof photo === 'string' ? photo : undefined}
              alt={name}
              sx={{
                width: 44,
                height: 44,
                borderRadius: 1,
                bgcolor: 'primary.lighter',
                color: 'primary.main',
                flexShrink: 0,
              }}
            >
              <Iconify icon="solar:users-group-rounded-bold" width={24} />
            </Avatar>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }} noWrap>
                {name}
              </Typography>
              <Typography variant="body2" fontSize={13} color="textSecondary" noWrap>
                {branchName} {age !== '-' && `• ${age}`}
              </Typography>
            </Box>
          </Stack>

          {/* منع الأيقونة من الخروج عبر تثبيت flexShrink */}
          <Box sx={{ flexShrink: 0 }}>
            <PatientDropdownActions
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

          {nationalId && (
            <Stack direction="row" alignItems="center" spacing={0.5}>
              <Iconify icon="solar:card-2-linear" width={15} color="text.secondary" sx={{ flexShrink: 0 }} />
              <Typography variant="body2" color="textSecondary" noWrap>
                {t('patients.table.national_id')}: {nationalId}
              </Typography>
            </Stack>
          )}
        </Stack>
      </Box>

      {/* Footer Chips */}
      <Stack direction="row" spacing={0.5} flexWrap="wrap" mt={1.5}>
        {gender && (
          <Chip
            label={t(`patients.gender.${gender}`) || gender}
            size="small"
            variant="soft"
            sx={{
              textTransform: 'capitalize',
              my: 0.25,
              color: gender === 'male' ? 'info.main' : 'secondary.main',
              bgcolor: gender === 'male' ? 'info.light' : 'secondary.light',
            }}
          />
        )}
        {maritalStatus && (
          <Chip
            label={t(`patients.marital_status.${maritalStatus}`) || maritalStatus}
            size="small"
            variant="outlined"
            sx={{ textTransform: 'capitalize', my: 0.25 }}
          />
        )}
      </Stack>
    </Box>
  );
};

PatientCard.propTypes = {
  row: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default PatientCard;