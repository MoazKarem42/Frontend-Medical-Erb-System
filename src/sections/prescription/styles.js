import { mainCardStyle } from 'src/shared';

export const prescriptionContactIconStyle = (theme) => ({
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

export const prescriptionAvatarStyle = {
  width: { xs: 48, md: 56 },
  height: { xs: 48, md: 56 },
  borderRadius: 1.5,
};

export const prescriptionCardStyle = (theme) => ({
  ...mainCardStyle,
  p: 2,
  borderRadius: 2,
  transition: theme.transitions.create(['box-shadow', 'border-color'], {
    duration: theme.transitions.duration.shorter,
  }),
  '&:hover': {
    boxShadow: theme.customShadows.z8,
  },
});
