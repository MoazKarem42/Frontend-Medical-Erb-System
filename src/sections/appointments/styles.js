import { alpha } from '@mui/material/styles';

// ----------------------------------------------------------------------

export const appointmentsViewSearchFieldSx = {
  width: 250,
};

export const appointmentsViewNewButtonSx = {
  gap: 0.5,
};

export const appointmentsViewDividerSx = {
  my: 3,
  width: '100%',
  height: '1px',
  bgcolor: 'system.greyLight',
};

export const appointmentsViewFiltersRowSx = {
  mb: 3,
};

export const getAppointmentsViewUtilityToggleSx = (theme, isUtilityAppEnabled) => ({
  display: 'inline-flex',
  alignItems: 'center',
  px: { xs: 1, sm: 1.5 },
  py: 0.5,
  borderRadius: 1,
  border: `1px solid ${theme.palette.divider}`,
  bgcolor: 'background.neutral',
  transition: theme.transitions.create(['border-color', 'box-shadow'], {
    duration: theme.transitions.duration.shorter,
  }),
  ...(isUtilityAppEnabled && {
    borderColor: theme.palette.primary.main,
    boxShadow: `0 0 0 1px ${alpha(theme.palette.primary.main, 0.24)}`,
  }),
});

export const appointmentsViewUtilityToggleLabelSx = {
  m: 0,
  gap: { xs: 0.75, sm: 1.5 },
  alignItems: 'center',
  userSelect: 'none',
};

export const appointmentsViewUtilityToggleTextSx = {
  lineHeight: 1.2,
  maxWidth: { xs: 120, sm: 220, md: 'none' },
};

export const appointmentFilterClearAllSx = {
  textDecorationLine: 'underline',
  cursor: 'pointer',
};

export const appointmentPopupFooterSx = {
  flexDirection: 'row',
  gap: 2,
  my: 3,
  pt: 6,
  justifyContent: 'end',
};

export const appointmentPopupSubmitButtonSx = {
  py: 1.25,
};

export const appointmentCreateEditPopupStyles = {
  sectionTitle: {
    bgcolor: 'background.default',
    px: 3,
    py: 1,
    mt: 4,
    mb: 2,
  },
  scheduleSection: {
    px: 2.5,
    mb: 4.5,
  },
  fullWidthField: {
    width: '100%',
  },
  halfWidthField: {
    width: '50%',
  },
};
