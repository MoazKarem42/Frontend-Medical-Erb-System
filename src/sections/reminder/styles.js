import { alpha } from '@mui/material/styles';

import { mainCardStyle } from 'src/shared';

// ----------------------------------------------------------------------
// Reminders & Follow-ups Styling Tokens
// ----------------------------------------------------------------------

export const kanbanBoardStyle = {
  display: 'flex',
  overflowX: 'auto',
  gap: 2.5,
  p: { xs: 1, md: 1.5 },
  width: '100%',
  alignItems: 'flex-start',
};

export const kanbanColumnStyle = (theme, isDraggingOver = false) => ({
  flex: 1,
  minWidth: { xs: 290, sm: 330 },
  maxWidth: { md: 400 },
  bgcolor: isDraggingOver
    ? alpha(theme.palette.primary.main, 0.06)
    : alpha(theme.palette.grey[500], 0.04),
  borderRadius: 2.5,
  border: `1px solid ${
    isDraggingOver
      ? alpha(theme.palette.primary.main, 0.35)
      : alpha(theme.palette.grey[500], 0.12)
  }`,
  p: 2,
  display: 'flex',
  flexDirection: 'column',
  transition: theme.transitions.create(['background-color', 'border-color'], {
    duration: theme.transitions.duration.shorter,
  }),
});

export const kanbanColumnHeaderStyle = (theme, status) => {
  let color = theme.palette.info.main;
  let bg = alpha(theme.palette.info.main, 0.12);

  if (status === 'pending') {
    color = theme.palette.warning.main;
    bg = alpha(theme.palette.warning.main, 0.12);
  } else if (status === 'sent') {
    color = theme.palette.success.main;
    bg = alpha(theme.palette.success.main, 0.12);
  } else if (status === 'cancelled') {
    color = theme.palette.error.main;
    bg = alpha(theme.palette.error.main, 0.12);
  }

  return {
    px: 1.5,
    py: 1,
    borderRadius: 1.5,
    bgcolor: bg,
    color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    mb: 2,
  };
};

export const reminderCardStyle = (theme, isDragging = false, status = 'pending') => {
  let borderLeftColor = theme.palette.warning.main;
  if (status === 'sent') borderLeftColor = theme.palette.success.main;
  if (status === 'cancelled') borderLeftColor = theme.palette.error.main;

  return {
    ...mainCardStyle,
    p: 2,
    mb: 2,
    borderRadius: 2,
    bgcolor: theme.palette.background.paper,
    border: `1px solid ${
      isDragging ? theme.palette.primary.main : alpha(theme.palette.grey[500], 0.16)
    }`,
    borderLeft: `4px solid ${borderLeftColor}`,
    boxShadow: isDragging ? theme.customShadows.z16 : theme.customShadows.card,
    transform: isDragging ? 'rotate(1.5deg)' : 'none',
    cursor: 'grab',
    '&:active': {
      cursor: 'grabbing',
    },
    transition: theme.transitions.create(['box-shadow', 'border-color', 'transform'], {
      duration: theme.transitions.duration.shorter,
    }),
    '&:hover': {
      boxShadow: theme.customShadows.z8,
      transform: isDragging ? 'rotate(1.5deg)' : 'translateY(-2px)',
    },
  };
};

export const getTypeColor = (type) => {
  switch (type) {
    case 'appointment':
      return 'primary';
    case 'follow_up':
      return 'info';
    case 'custom':
    default:
      return 'secondary';
  }
};
