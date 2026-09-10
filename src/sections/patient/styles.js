import { mainCardStyle } from 'src/shared';

export const patientContactIconStyle = (theme) => ({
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

export const patientAvatarStyle = {
  width: { xs: 48, md: 56 },
  height: { xs: 48, md: 56 },
  borderRadius: 1.5,
};
