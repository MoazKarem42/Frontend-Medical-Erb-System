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

// from hooks

const UserCard = ({
  row,
  onEdit,
  onViewDetails,
  onPassword,
  onPermissions,
  onAssignToGroup,
  onDeactivate,
  onDelete,
  onReactivate,
}) => {
  const {
    username,
    email,
    avatar,
    is_active,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    genderLabel,
    statusLabel,
  } = useUserCard({ row });

  return (
    <Box onContextMenu={handleContextMenu} sx={mainCardStyle} p={2}>
      <Stack direction="row" justifyContent="space-between" spacing={2}>
        <Stack
          onClick={() => onViewDetails(row)}
          direction="row"
          spacing={1}
          sx={{ flex: 1, cursor: 'pointer' }}
        >
          <Avatar sx={{ width: { xs: 38, md: 48 }, height: { xs: 38, md: 48 } }} src={avatar} />
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {username}
            </Typography>
            <Typography variant="body2" fontSize={13} color="textSecondary">
              {genderLabel}
            </Typography>
          </Box>
        </Stack>

        <UseDropdownActions
          {...{
            row,
            onEdit,
            onViewDetails,
            onPassword,
            onPermissions,
            onAssignToGroup,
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
        status={is_active ? 'Activated' : 'Deactivated'}
        labelStatus={statusLabel}
        sx={{
          mt: 2,
        }}
      />
    </Box>
  );
};

export default UserCard;
