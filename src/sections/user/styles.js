import { mainCardStyle } from 'src/shared';

export const userContactIconStyle = (theme) => ({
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
export const userImageStyle = {
  width: { xs: 90, md: 120 },
  height: { xs: 90, md: 120 },
};

export const availabilityGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 2,
  mb: 3,
};

export const availabilityDayTitleStyle = {
  textTransform: 'capitalize',
  borderBottom: '1px solid',
  borderColor: 'system.greyLight',
  pb: 1,
  width: '100%',
  textAlign: 'center',
};

export const availabilityTimeStyle = {
  bgcolor: 'background.default',
  px: 2,
  py: 1,
  borderRadius: 1,
  width: '100%',
  textAlign: 'center',
};
