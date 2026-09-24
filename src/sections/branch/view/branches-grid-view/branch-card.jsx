import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import { mainCardStyle } from 'src/shared';
import BranchDropdownActions from '../../branch-dropdown-actions';
import useBranchCard from '../../hooks/use-branch-card';
import { usePermission } from 'src/hooks/use-permission';

const BranchCard = ({
  row,
  onEdit,
  onViewDetails,
  onDelete,
}) => {
  const { haveAccess } = usePermission('branches');
  const canViewDetails = haveAccess('viewDetails');

  const {
    t,
    name,
    clinicName,
    email,
    phone,
    address,
    workingDays,
    workingHours,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useBranchCard({ row });

  return (
    <Box onContextMenu={handleContextMenu} sx={mainCardStyle} p={2}>
      <Stack direction="row" justifyContent="space-between" spacing={2}>
        <Stack
          onClick={canViewDetails ? () => onViewDetails(row) : undefined}
          direction="row"
          spacing={1.5}
          sx={{ flex: 1, cursor: canViewDetails ? 'pointer' : 'default', alignItems: 'center' }}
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
            <Iconify icon="fluent:branch-16-filled" width={24} />
          </Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {name}
            </Typography>
            <Typography variant="body2" fontSize={13} color="textSecondary">
              {clinicName}
            </Typography>
          </Box>
        </Stack>

        <BranchDropdownActions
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
      </Stack>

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
            <Iconify icon="solar:phone-linear" width={15} color="text.secondary" />
            <Typography variant="body2" color="textSecondary">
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
            <Iconify icon="solar:letter-linear" width={15} color="text.secondary" />
            <Typography variant="body2" color="textSecondary">
              {email}
            </Typography>
          </Stack>
        )}

        {address && (
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <Iconify icon="solar:map-point-linear" width={15} color="text.secondary" />
            <Typography variant="body2" color="textSecondary" noWrap>
              {address}
            </Typography>
          </Stack>
        )}

        {workingHours !== '-' && (
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <Iconify icon="solar:clock-circle-linear" width={15} color="text.secondary" />
            <Typography variant="body2" color="textSecondary">
              {workingHours}
            </Typography>
          </Stack>
        )}
      </Stack>

      {Array.isArray(workingDays) && workingDays.length > 0 && (
        <Stack direction="row" spacing={0.5} flexWrap="wrap" mt={1.5}>
          {workingDays.map((day) => (
            <Chip
              key={day}
              label={t(`branches.days.${day}`) || day}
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

export default BranchCard;
