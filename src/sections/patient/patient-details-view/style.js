import { alpha } from '@mui/material/styles';

// ----------------------------------------------------------------------
// Patient Details View Styles
// ----------------------------------------------------------------------

export const summaryCardStyle = (theme, color = 'primary') => ({
  p: 2.5,
  borderRadius: 2,
  border: `1px solid ${alpha(theme.palette[color].main, 0.2)}`,
  bgcolor: alpha(theme.palette[color].main, 0.03),
  boxShadow: theme.customShadows.card,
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

export const summaryIconBoxStyle = (theme, color = 'primary') => ({
  width: 52,
  height: 52,
  borderRadius: 1.5,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  bgcolor: alpha(theme.palette[color].main, 0.12),
  color: theme.palette[color].main,
  flexShrink: 0,
});

export const summaryChipStyle = {
  height: 20,
  fontSize: 11,
  fontWeight: 700,
};

export const timelineChipStyle = {
  height: 22,
  fontSize: 12,
  fontWeight: 700,
};

export const paymentCardStyle = (theme) => ({
  p: { xs: 2, sm: 2.5 },
  borderRadius: 2,
  border: `1px solid ${alpha(theme.palette.success.main, 0.24)}`,
  borderLeft: `5px solid ${theme.palette.success.main}`,
  boxShadow: theme.customShadows.card,
  bgcolor: theme.palette.background.paper,
  transition: theme.transitions.create(['box-shadow', 'transform'], {
    duration: theme.transitions.duration.shorter,
  }),
  '&:hover': {
    boxShadow: theme.customShadows.z8,
    transform: 'translateY(-1px)',
  },
});

export const invoiceCardStyle = (theme) => ({
  p: { xs: 2, sm: 2.5 },
  borderRadius: 2,
  border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
  borderLeft: `5px solid ${theme.palette.primary.main}`,
  boxShadow: theme.customShadows.card,
  bgcolor: theme.palette.background.paper,
  transition: theme.transitions.create(['box-shadow', 'transform'], {
    duration: theme.transitions.duration.shorter,
  }),
  '&:hover': {
    boxShadow: theme.customShadows.z8,
    transform: 'translateY(-1px)',
  },
});

export const paymentMethodChipStyle = (theme) => ({
  fontSize: 12,
  fontWeight: 600,
  borderColor: alpha(theme.palette.grey[500], 0.32),
});

export const paymentChipStyle = {
  fontWeight: 700,
  color: 'success.main',
  bgcolor: 'success.light',
};

export const invoiceChipStyle = {
  fontWeight: 700,
  color: 'primary.main',
  bgcolor: 'primary.light',
};

export const statusChipStyle = (statusColor) => ({
  height: 22,
  fontSize: 11,
  fontWeight: 700,
  color: `${statusColor}.main`,
  bgcolor: `${statusColor}.light`,
});

export const notesStyle = (theme) => ({
  color: 'text.secondary',
  fontStyle: 'italic',
  bgcolor: alpha(theme.palette.grey[500], 0.06),
  px: 1,
  py: 0.25,
  borderRadius: 1,
});

export const paymentAmountTypographyStyle = {
  fontWeight: 700,
  color: 'success.main',
  display: 'flex',
  alignItems: 'center',
  gap: 0.5,
};

export const tabEmptyContentStyle = {
  py: 6,
};

export const paginationWrapperStyle = {
  mt: 2,
};
