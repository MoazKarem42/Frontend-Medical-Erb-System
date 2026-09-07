export const appointmentCardStyles = () => ({
  bgcolor: 'background.paper',
  borderRadius: '6px',
  boxShadow: '48px 27px 74px 0 #0815341F',
  padding: 1,
});

export const appointmentCalenderStyles = (theme) => ({
  display: 'flex',
  overflowX: 'auto',
  flexDirection: 'column',
  gap: 3,
  '& button': {
    boxShadow: 'none !important',
  },
  '& .fc-theme-standard .fc-scrollgrid': {
    border: 'none',
  },
  '& .appointment-day': {
    backgroundColor: 'background.paper',
    opacity: 1,
    cursor: 'pointer',
  },
  '& .fc-event-title': {
    color: `${theme.palette.warning.main} !important`,
    border: '1px solid currentColor',
    width: 'fit-content',
    padding: '0px 8px',
    position: 'absolute',
    bottom: '0',
    fontSize: '13px !important',
    fontWeight: 500,
    fontStyle: 'normal !important',
    borderRadius: '6px',
    bgcolor: `${theme.palette.warning.light} !important`,
  },
  '& .fc-daygrid-day-frame .appointment-day::after': {
    content: '"●"',
    position: 'absolute',
    bottom: '4px',
    right: '4px',
    color: 'success.main',
    fontSize: '10px',
  },
  '& .fc .fc-daygrid-day-frame': {
    backgroundColor: 'system.greyLight',
    height: '100px !important',
    padding: 1,
  },
  '& td': {
    border: 'none',
  },
  '& .fc-col-header-cell ': {
    height: 40,
    color: 'text.primary',
    fontSize: 20,
    fontWeight: 500,
    border: 'none',
    '& .fc-scrollgrid-sync-inner': {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100%',
    },
  },
});

export const appointmentCalendarDateRangePaperSx = {
  p: 2,
  pt: 0,
  display: 'flex',
  alignItems: 'center',
  gap: 2,
  flexWrap: 'wrap',
};

export const appointmentCalendarDateRangeLabelSx = {
  minWidth: 120,
  mt: '28px',
};

export const appointmentCalendarDateRangePickerSx = {
  width: '230px',
};

export const appointmentCalendarLayoutSx = {
  display: 'flex',
  gap: 2,
  flexWrap: 'wrap',
};

export const appointmentCalendarWrapperSx = {
  flex: 1,
  minWidth: 300,
  overflowX: 'auto',
  overflowY: 'visible',
  WebkitOverflowScrolling: 'touch',
  '& .fc-view-harness': {
    minWidth: 1000,
  },
};

export const appointmentCalendarSidePanelSx = {
  width: 300,
  bgcolor: 'background.paper',
  p: 2,
  borderRadius: 0.75,
  overflow: 'auto',
};

export const appointmentCalendarCloseIconSx = {
  cursor: 'pointer',
};
