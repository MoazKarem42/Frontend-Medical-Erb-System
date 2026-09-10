import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import { useTheme } from '@mui/material';
import Typography from '@mui/material/Typography';

import Iconify from '../iconify';

export default function Status({ status, statusLabel, colorStyle, sx, isDropdown = false, onClick }) {
  const theme = useTheme();

  const renderStatueColor = (st) => {
    switch (st?.toLowerCase()) {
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
      case 'emergency':
        return {
          borderColor: 'error.main',
          color: 'error.main',
          backgroundColor: 'error.light',
        };

      case 'completed':
      case 'approved':
      case 'follow_up':
        return {
          borderColor: 'success.main',
          color: 'success.main',
          backgroundColor: 'success.light',
        };

      case 'rescheduled':
      case 'scheduled':
      case 'consultation':
        return {
          borderColor: 'info.main',
          color: 'info.main',
          backgroundColor: 'info.light',
        };

      case 'confirmed':
        return {
          borderColor: 'primary.main',
          color: 'primary.main',
          backgroundColor: 'primary.light',
        };

      case 'checked_in':
      case 'treatment':
        return {
          borderColor: 'warning.main',
          color: 'warning.main',
          backgroundColor: 'warning.light',
        };

      case 'no_show':
      case 'paused':
      case 'other':
        return {
          borderColor: 'grey.500',
          color: theme.palette.grey[700] || 'grey.700',
          backgroundColor: 'system.greyLight',
        };

      case 'in_progress':
      case 'procedure':
        return {
          borderColor: 'secondary.main',
          color: 'secondary.main',
          backgroundColor: 'secondary.light',
        };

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
        return {
          borderColor: 'grey.500',
          color: 'text.secondary',
          backgroundColor: 'system.greyLight',
        };
    }
  };

  const computedStyle = colorStyle || renderStatueColor(status);

  return (
    <Box
      onClick={onClick}
      display="flex"
      alignItems="center"
      justifyContent="center"
      sx={{
        ...computedStyle,
        width: 'fit-content',
        p: '.08rem .5rem',
        minWidth:'120px',
        borderRadius: '6px',
        border: '1px solid currentColor',
        cursor: isDropdown ? 'pointer' : 'default',
        userSelect: 'none',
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
  statusLabel: PropTypes.node,
  colorStyle: PropTypes.object,
  sx: PropTypes.object,
  isDropdown: PropTypes.bool,
  onClick: PropTypes.func,
};
