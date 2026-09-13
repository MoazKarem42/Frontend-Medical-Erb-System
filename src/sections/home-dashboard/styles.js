import { mainCardStyle } from 'src/shared';

export const dashboardCardStyle = (theme) => ({
  ...mainCardStyle,
  p: 2.5,
  borderRadius: 2,
  border: `1px solid ${theme.palette.divider}`,
  boxShadow: theme.customShadows.card,
  transition: theme.transitions.create(['box-shadow', 'border-color'], {
    duration: theme.transitions.duration.shorter,
  }),
  '&:hover': {
    boxShadow: theme.customShadows.z8,
  },
});

export const dashboardMetricCardStyle = (theme) => ({
  p: 2.5,
  borderRadius: 2,
  boxShadow: theme.customShadows.card,
  border: `1px solid ${theme.palette.divider}`,
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  transition: theme.transitions.create(['box-shadow', 'transform'], {
    duration: theme.transitions.duration.shorter,
  }),
  '&:hover': {
    boxShadow: theme.customShadows.z8,
    transform: 'translateY(-2px)',
  },
});

export const dashboardFilterBarStyle = (theme) => ({
  p: 2,
  mb: 3,
  borderRadius: 2,
  bgcolor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  boxShadow: theme.customShadows.card,
});
