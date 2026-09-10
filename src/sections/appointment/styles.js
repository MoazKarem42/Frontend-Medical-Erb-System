import { mainCardStyle } from 'src/shared';

export const appointmentContactIconStyle = (theme) => ({
  ...mainCardStyle,
  width: 32,
  height: 32,
  borderRadius: '50%',
  color: 'text.primary',
  boxShadow: theme.customShadows.primary,
  transition: theme.transitions.create(['background-color'], {
    duration: theme.transitions.duration.shorter,
  }),
  '&:hover': {
    bgcolor: theme.palette.divider,
  },
});

export const appointmentAvatarStyle = {
  width: { xs: 48, md: 56 },
  height: { xs: 48, md: 56 },
  borderRadius: 1.5,
};

export const APPOINTMENT_STATUS_COLOR = {
  scheduled: 'info',
  confirmed: 'primary',
  checked_in: 'warning',
  in_progress: 'secondary',
  completed: 'success',
  cancelled: 'error',
  no_show: 'default',
};

export const APPOINTMENT_TYPE_COLOR = {
  consultation: 'info',
  follow_up: 'success',
  treatment: 'warning',
  procedure: 'secondary',
  emergency: 'error',
  other: 'default',
};

export const APPOINTMENT_STATUS_STYLE = {
  scheduled: {
    borderColor: 'info.main',
    color: 'info.main',
    backgroundColor: 'info.light',
  },
  confirmed: {
    borderColor: 'primary.main',
    color: 'primary.main',
    backgroundColor: 'primary.light',
  },
  checked_in: {
    borderColor: 'warning.main',
    color: 'warning.main',
    backgroundColor: 'warning.light',
  },
  in_progress: {
    borderColor: 'secondary.main',
    color: 'secondary.main',
    backgroundColor: 'secondary.light',
  },
  completed: {
    borderColor: 'success.main',
    color: 'success.main',
    backgroundColor: 'success.light',
  },
  cancelled: {
    borderColor: 'error.main',
    color: 'error.main',
    backgroundColor: 'error.light',
  },
  no_show: {
    borderColor: 'grey.500',
    color: 'grey.700',
    backgroundColor: 'system.greyLight',
  },
};

export const APPOINTMENT_TYPE_STYLE = {
  consultation: {
    borderColor: 'info.main',
    color: 'info.main',
    backgroundColor: 'info.light',
  },
  follow_up: {
    borderColor: 'success.main',
    color: 'success.main',
    backgroundColor: 'success.light',
  },
  treatment: {
    borderColor: 'warning.main',
    color: 'warning.main',
    backgroundColor: 'warning.light',
  },
  procedure: {
    borderColor: 'secondary.main',
    color: 'secondary.main',
    backgroundColor: 'secondary.light',
  },
  emergency: {
    borderColor: 'error.main',
    color: 'error.main',
    backgroundColor: 'error.light',
  },
  other: {
    borderColor: 'grey.500',
    color: 'grey.700',
    backgroundColor: 'system.greyLight',
  },
};
