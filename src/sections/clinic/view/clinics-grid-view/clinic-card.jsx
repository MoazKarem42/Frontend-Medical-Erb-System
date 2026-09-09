// from mui
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// from components
import Iconify from 'src/components/iconify';
import Status from 'src/components/status/Status';
import { mainCardStyle } from 'src/shared';
import ClinicDropdownActions from '../../clinic-dropdown-actions';
import useClinicCard from '../../hooks/use-clinic-card';

const ClinicCard = ({
  row,
  onEdit,
  onViewDetails,
  onDeactivate,
  onDelete,
  onReactivate,
}) => {
  const {
    name,
    email,
    phone,
    taxNumber,
    logo,
    isActive,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    statusLabel,
  } = useClinicCard({ row });

  return (
    <Box onContextMenu={handleContextMenu} sx={mainCardStyle} p={2}>
      <Stack direction="row" justifyContent="space-between" spacing={2}>
        <Stack
          onClick={() => onViewDetails(row)}
          direction="row"
          spacing={1.5}
          sx={{ flex: 1, cursor: 'pointer', alignItems: 'center' }}
        >
          <Avatar
            sx={{ width: { xs: 38, md: 48 }, height: { xs: 38, md: 48 }, borderRadius: 1 }}
            src={logo}
          >
            {name?.charAt(0)?.toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {name}
            </Typography>
            {taxNumber && (
              <Typography variant="body2" fontSize={13} color="textSecondary">
                {taxNumber}
              </Typography>
            )}
          </Box>
        </Stack>

        <ClinicDropdownActions
          {...{
            row,
            onEdit,
            onViewDetails,
            onDeactivate,
            onDelete,
            onReactivate,
            anchorEl,
            mousePos,
            handleIconClick,
            handleClose,
          }}
        />
      </Stack>

      {email && (
        <Stack
          direction="row"
          alignItems="center"
          spacing={0.5}
          mt={2}
          component="a"
          href={`mailto:${email}`}
          sx={{
            textDecoration: 'none',
          }}
        >
          <Iconify icon="solar:letter-linear" width={15} color="text.secondary" />

          <Typography variant="body2" color="textSecondary">
            {email}
          </Typography>
        </Stack>
      )}

      {phone && (
        <Stack
          direction="row"
          alignItems="center"
          spacing={0.5}
          mt={1}
          component="a"
          href={`tel:${phone}`}
          sx={{
            textDecoration: 'none',
          }}
        >
          <Iconify icon="solar:phone-linear" width={15} color="text.secondary" />

          <Typography variant="body2" color="textSecondary">
            {phone}
          </Typography>
        </Stack>
      )}

      <Status
        status={isActive ? 'Activated' : 'Deactivated'}
        labelStatus={statusLabel}
        sx={{
          mt: 2,
        }}
      />
    </Box>
  );
};

export default ClinicCard;
