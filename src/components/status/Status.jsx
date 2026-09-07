import { Box, Typography, useTheme } from '@mui/material';
import PropTypes from 'prop-types';
import Iconify from '../iconify';

export default function Status({ status, statusLabel, sx, isDropdown = false, onClick }) {
  // const renderStatueColor = status =>  {
  //   switch ([approved].includes(status?.toLowerCase())) {
  //     case ({
  //       backgroundColor: '#E7F0D8',
  //       color: 'success.mint',
  //     }):

  //       break;

  //     default:
  //       break;
  //   }
  // }
  const theme = useTheme();

  const renderStatueColor = (status) => {
    console.log('status?.toLowerCase()', status?.toLowerCase());
    switch (status?.toLowerCase()) {
      case 'activated':
      case 'new':
      case 'to_be_confirmed':
        return {
          backgroundColor: 'system.cyanLight',
          color: 'system.cyan',
        };
      case 'deactivated':
      case 'urgent':
      case 'not_interested':
        return {
          backgroundColor: 'error.mainLight',
          color: 'error.main',
        };
      case 'under_review':
      case 'high':
      case 'followup':
        return {
          backgroundColor: 'system.orangeLight',
          color: 'system.orange',
        };

      case 'won':
      case 'low':
      case 'active':
        return {
          backgroundColor: 'success.light',
          color: 'success.main',
        };
      case 'medium':
        return {
          backgroundColor: 'info.light',
          color: 'info.main',
        };

      case 'lost':
        return {
          backgroundColor: 'system.greyLight',
          color: theme.palette.grey[700],
        };

      case 'dnd':
      case 'planned':
        return {
          backgroundColor: 'system.purpleLight',
          color: 'system.purple',
        };

      case 'contacted':
        return {
          backgroundColor: 'system.blueLight',
          color: 'system.blue',
        };

      case 'qualified':
        return {
          backgroundColor: 'system.pinkLight',
          color: 'system.pink',
        };

      case 'appointment':
        return {
          backgroundColor: 'warning.light',
          color: 'warning.main',
        };

      case 'cancelled':
      case 'canceled':
      case 'failed':
      case 'rejected':
        return {
          borderColor: 'error.main',
          color: 'error.main',
          backgroundColor: 'error.light',
        };

      case 'completed':
      case 'approved':
        return {
          borderColor: 'success.main',
          color: 'success.main',
          backgroundColor: 'success.light',
        };

      case 'rescheduled':
        return {
          borderColor: 'info.main',
          color: 'info.main',
          backgroundColor: 'info.light',
        };

      case 'no_show':
      case 'paused':
        return {
          borderColor: 'grey.700',
          color: 'grey.700',
          backgroundColor: 'system.greyLight',
        };
      case 'scheduled':
        return {
          borderColor: 'warning.main',
          color: 'warning.main',
          backgroundColor: 'warning.light',
        };

      case 'in_progress':
      case 'sending':

        return {
          borderColor: 'system.pink',
          color: 'system.pink',
          backgroundColor: 'system.pinkLight',
        };

      case 'pending':
        return {
          borderColor: 'warning.main',
          color: 'warning.main',
          backgroundColor: 'warning.light',
        };

      case 'delayed':
        return {
          borderColor: 'system.orange',
          color: 'system.orange',
          backgroundColor: 'system.orangeLight',
        };

      case 'done':
      case 'launched':
        return {
          borderColor: 'success.main',
          color: 'success.main',
          backgroundColor: 'success.light',
        };

      default:
        break;
    }
  };

  return (
    <Box
      onClick={onClick}
      display="flex"
      alignItems="center"
      sx={{
        ...renderStatueColor(status),
        width: 'fit-content',
        p: '.08rem .5rem',
        borderRadius: '6px',
        border: '1px solid currentColor',
        cursor: isDropdown && 'pointer',
        ...sx,
      }}
    >
      <Typography
        variant="caption"
        fontWeight={500}
        align="center"
        fontSize={13}
        sx={{ textTransform: 'capitalize' }}
      >
        {statusLabel ?? status}
      </Typography>
      {isDropdown && <Iconify icon="eva:arrow-ios-downward-fill" width={14} sx={{ ml: 0.25 }} />}
    </Box>
  );
}

Status.propTypes = {
  status: PropTypes.string,
};
