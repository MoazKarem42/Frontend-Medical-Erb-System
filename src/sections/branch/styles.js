import { mainCardStyle } from 'src/shared';

export const branchContactIconStyle = (theme) => ({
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

export const branchImageStyle = {
  width: { xs: 70, md: 90 },
  height: { xs: 70, md: 90 },
  borderRadius: 1.5,
};
