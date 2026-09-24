// from mui
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// from components
import Iconify from 'src/components/iconify';
import Status from 'src/components/status/Status';
import { mainCardStyle } from 'src/shared';
import UseDropdownActions from '../../user-dropdown-actions';
import useUserCard from '../../hooks/use-user-card';
import { usePermission } from 'src/hooks/use-permission';

const UserCard = ({
  row,
  onEdit,
  onViewDetails,
  onPassword,
  onDeactivate,
  onDelete,
  onReactivate,
}) => {
  const { haveAccess } = usePermission('users');
  const canViewDetails = haveAccess('viewDetails');

  const {
    name,
    email,
    role,
    avatar,
    isActive,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    statusLabel,
  } = useUserCard({ row });

  return (
    <Box onContextMenu={handleContextMenu} sx={mainCardStyle} p={2}>
      <Stack direction="row" justifyContent="space-between" spacing={2}>
        <Stack
          onClick={canViewDetails ? () => onViewDetails(row) : undefined}
          direction="row"
          spacing={1}
          sx={{ flex: 1, cursor: canViewDetails ? 'pointer' : 'default', alignItems: 'center' }}
        >
          <Avatar sx={{ width: { xs: 38, md: 48 }, height: { xs: 38, md: 48 } }} src={avatar} />
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {name}
            </Typography>
            <Typography
              variant="body2"
              fontSize={13}
              color="textSecondary"
              sx={{ textTransform: 'capitalize' }}
            >
              {role}
            </Typography>
          </Box>
        </Stack>

        <UseDropdownActions
          {...{
            row,
            onEdit,
            onViewDetails,
            onPassword,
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
        <Iconify icon="circum:calendar-date" width={15} color="text.secondary" />

        <Typography variant="body2" color="textSecondary">
          {email}
        </Typography>
      </Stack>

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

export default UserCard;
