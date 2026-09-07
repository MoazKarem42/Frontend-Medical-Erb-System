import { Select } from '@mui/material';
import InputBase from '@mui/material/InputBase';
import { styled } from '@mui/material/styles';
import { border, borderColor, display } from '@mui/system';

export const LabelStyles = {
  transform: 'none',
  fontWeight: '500 !important',
  fontSize: '14px !important',
  color: 'grey.600',
};

export const MainInput = styled(InputBase, {
  shouldForwardProp: (prop) => prop !== 'size',
  // shouldForwardProp: (prop) => !['size', 'startAdornment', 'endAdornment'].includes(prop),
})(({ theme, size, startAdornment, endAdornment, wrapLabel }) => ({
  '& .MuiInputAdornment-root': {
    position: 'absolute',
  },
  '& .MuiInputAdornment-positionEnd': {
    insetInlineEnd: 15,
  },

  'label + &': {
    marginTop: !wrapLabel ? theme.spacing(3.5) : null,
    color: 'text.primary',
  },
  '& .MuiInputBase-input': {
    borderRadius: '6px',
    border: '1px solid',
    color: 'text.primary',
    borderColor: theme.palette.system.greyLight,

    fontSize: 14,
    fontWeight: 500,
    padding: size === 'small' ? '5.5px 10px' : size === 'large' ? '10px 16px' : '6.94px 10px',
    transition: theme.transitions.create(['border-color', 'background-color', 'box-shadow']),
    paddingInlineEnd: endAdornment && 35,
    '&:focus': {
      color: 'text.primary',
    },
    ...theme.applyStyles?.('dark', {
      // backgroundColor: '#1A2027',
      // borderColor: '#2D3843',
    }),
    '&.Mui-disabled': {
      backgroundColor: `${theme.palette.grey[200]} !important`,
      cursor: 'not-allowed',
    },
  },
}));

export const MainSelect = styled(Select, {
  shouldForwardProp: (prop) => prop !== 'size',
})(({ theme, size }) => ({
  'label + &': {
    marginTop: theme.spacing(3.5),
    color: 'text.primary',
  },
  borderRadius: '6px',
  border: '1px solid',
  borderColor: theme.palette.system.greyLight,

  fontSize: 14,
  fontWeight: 500,
  color: 'text.primary',
  '& fieldset': {
    border: 'none !important',
  },
  '&.MuiInputBase-root:focus-visible': {
    // color: grey[800],
  },
  '& .MuiSelect-select': {
    padding: 0,
    padding: size === 'small' ? '5.5px 10px' : size === 'large' ? '10px 16px' : '6.94px 10px',
  },
  '& .MuiPaper-root': {
    bgcolor: '#aa3030',
  },
  '&.Mui-focused': {
    color: 'text.primary',
    borderColor: theme.palette.primary.main,
  },
  '&.Mui-disabled': {
    backgroundColor: `${theme.palette.grey[200]} !important`,
    cursor: 'not-allowed',
  },

  ...theme.applyStyles?.('dark', {
    // backgroundColor: '#1A2027',
    // borderColor: '#2D3843',
  }),
}));

export const mainDateInputStyles = (
  theme,
  sx,
  showTimeSelectOnly,
  isAvailableTime,
  isAppointmentCalender,
  removeDisableTime
) => {
  const primary = theme.palette.primary.main;
  const textPrimary = theme.palette.text.primary;
  const textDisabled = theme.palette.text.disabled;
  const grey = theme.palette.grey[600];

  return {
    position: 'relative',

    '& .react-datepicker-wrapper': {
      width: '100%',
    },

    '& .react-datepicker': {
      backgroundColor: 'background.default',
      color: 'text.primary',
      border: 'none !important',
      display: 'flex',
      py: '16px',
    },

    '& .react-datepicker__input-container .MuiInputBase-formControl': {
      mt: '28px !important',
    },
    '& .react-datepicker__triangle': {
      display: 'none',
    },
    '& .react-datepicker__navigation': {
      top: '16px',
    },

    '& .react-datepicker__header': {
      backgroundColor: 'transparent !important',
      border: 'none !important',
    },

    '& .react-datepicker__current-month': {
      marginBlockEnd: '10px !important',
    },

    '& .react-datepicker__current-month, & .react-datepicker__day-name': {
      color: 'text.primary',
    },

    '& .react-datepicker-time__header': {
      display: showTimeSelectOnly ? 'block' : 'none',
      color: 'text.primary',
    },

    '& .react-datepicker__time-container': {
      borderLeft: 'none !important',
    },

    /* ---------- Days ---------- */

    '& .react-datepicker__day': {
      color: textPrimary,
      borderRadius: '50%',
      m: '6px',
      ...(isAvailableTime && {
        border: '1px solid',
        borderColor: `${primary} `,
      }),
    },

    '& .react-datepicker__day:hover': {
      backgroundColor: `${primary} !important`,
      borderRadius: '50%',
      color: theme.palette.primary.contrastText,
    },

    '& .react-datepicker__day--selected': {
      backgroundColor: `${primary} !important`,
      color: theme.palette.primary.contrastText,
      borderRadius: '50%',
    },

    '& .react-datepicker__day[aria-disabled="true"]': {
      color: textDisabled,
      cursor: 'not-allowed',
      backgroundColor: 'transparent !important',
      opacity: 0.3,
      border: '1px solid',
      borderColor: `transparent !important`,
    },

    '& .react-datepicker__day[aria-disabled="true"]:hover': {
      backgroundColor: 'transparent !important',
    },

    '& .react-datepicker__day--in-selecting-range': {
      backgroundColor: `${primary} !important`,
      color: theme.palette.primary.contrastText,
      borderRadius: '50%',
    },

    /* ---------- Time List ---------- */

    '& .react-datepicker__time-list': {
      backgroundColor: 'background.default',
      scrollbarWidth: 'none',
    },

    '& .react-datepicker__time-list-item': {
      ...(isAvailableTime && {
        border: '1px solid',
        borderColor: `${primary} !important`,
        marginBlock: '3px',
        borderRadius: '4px',
        cursor: 'pointer',
      }),
    },

    '& .react-datepicker__time-list-item:hover': {
      backgroundColor: `${primary} !important`,
      color: theme.palette.primary.contrastText,
      borderRadius: '4px',
    },

    '& .react-datepicker__time-list-item--selected': {
      backgroundColor: `${primary} !important`,
      color: 'text.primary',
      borderRadius: '4px',
    },
    '& .react-datepicker__day--in-range': {
      backgroundColor: `${primary} !important`,
      color: theme.palette.primary.contrastText,
    },

    '& .react-datepicker__time-list-item--disabled': {
      color: `${grey} !important`,
      backgroundColor: 'transparent !important',
      cursor: 'not-allowed !important',
      border: 'none !important',
      marginBlock: '3px',
      opacity: 0.2,
      ...(removeDisableTime && { display: 'none' }),
    },

    '& .react-datepicker__time-list-item--disabled:hover': {
      backgroundColor: 'transparent !important',
      color: `${grey} !important`,
    },

    '& .react-datepicker-popper': {
      zIndex: theme.zIndex.modal + 1,
    },

    // CLOSE ICON

    '& .react-datepicker__close-icon': {
      position: 'absolute',
      top: '20%',
      translateY: '-50%',
      right: isAppointmentCalender ? '0px !important' : '23px',
      color: `${primary} !important`,
    },
    '& .react-datepicker__close-icon:after': {
      backgroundColor: `${primary} !important`,
    },
    ...sx,
  };
};

//===== rhf days

export const dayStyle = (isActive) => ({
  px: 1.8,
  py: 0.5,
  borderRadius: '999px',
  border: '1px solid',
  borderColor: 'primary.main',
  bgcolor: isActive ? 'primary.main' : 'transparent',
  color: isActive ? 'common.white' : 'primary.main',
  fontSize: 12,
  fontWeight: 500,
  whiteSpace: 'nowrap',
  flexShrink: 0,
  transition: 'background-color 0.15s ease, color 0.15s ease',
});

export const daysWrapper = () => ({
  flexWrap: 'nowrap',
  overflowX: 'auto',
  overflowY: 'hidden',
  width: '100%',
  pb: 0.5,
  scrollbarWidth: 'none',
  msOverflowStyle: 'none',
  '&::-webkit-scrollbar': {
    display: 'none',
  },
});
