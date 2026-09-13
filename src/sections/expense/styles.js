import { mainCardStyle } from 'src/shared';

export const expenseCardStyle = (theme) => ({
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
