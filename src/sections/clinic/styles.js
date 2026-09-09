import { mainCardStyle } from 'src/shared';

export const clinicContactIconStyle = (theme) => ({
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

// details popup
export const clinicImageStyle = {
  width: { xs: 90, md: 120 },
  height: { xs: 90, md: 120 },
  borderRadius: 1.5,
};
