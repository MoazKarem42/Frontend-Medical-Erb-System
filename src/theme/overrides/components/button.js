import { buttonClasses } from '@mui/material/Button';
import { alpha } from '@mui/material/styles';

// ----------------------------------------------------------------------

const COLORS = ['white','primary', 'secondary', 'info', 'success', 'warning', 'error', 'dark'];

// ----------------------------------------------------------------------

export function button(theme) {
  const lightMode = theme.palette.mode === 'light';


  const rootStyles = (ownerState) => {
    const inheritColor = ownerState.color === 'inherit';

    const containedVariant = ownerState.variant === 'contained';
    const containedErrorVariant = ownerState.variant === 'contained' && ownerState.color === 'error';
    const containedLightVariant = ownerState.variant === 'contained' && ownerState.color === 'light';


    const outlinedVariant = ownerState.variant === 'outlined';

    const textVariant = ownerState.variant === 'text';

    const softVariant = ownerState.variant === 'soft';

    const smallSize = ownerState.size === 'small';

    const mediumSize = ownerState.size === 'medium';

    const largeSize = ownerState.size === 'large';

    const defaultStyle = {
      height: 32,
      fontSize:13,
      fontWeight: 600,
      ...(inheritColor && {
        // CONTAINED
    

   
     
        // TEXT
        ...(textVariant && {
          '&:hover': {
            backgroundColor: theme.palette.action.hover,
          },
        }),
        // SOFT
        ...(softVariant && {
          color: theme.palette.text.primary,
          backgroundColor: alpha(theme.palette.grey[500], 0.08),
          '&:hover': {
            backgroundColor: alpha(theme.palette.grey[500], 0.24),
          },
        }),
      }),
      ...(containedVariant && {
        color: theme.palette.common.white ,
        backgroundColor: theme.palette.primary.main,
        '&:hover': {
          backgroundColor: lightMode ? theme.palette.grey[700] : theme.palette.grey[400],
        },
      }),
      ...(containedLightVariant && {
        color: theme.palette.text.primary,
        backgroundColor: theme.palette.common.white ,
        // backgroundColor: theme.palette.mode === 'light' ? theme.palette.background.paper : theme.palette.primary.main,
        border: `1px solid ${theme.palette.system.greyLight}`,
        '&:hover': {
          backgroundColor: alpha(theme.palette.grey[500], 0.24),
        },
      }),


      ...(containedErrorVariant && {
        color: theme.palette.error.contrastText,
        backgroundColor: theme.palette.error.main,
        '&:hover': {
          backgroundColor: theme.palette.error.dark,
        },
      }),
         // OUTLINED
        //  ...(outlinedVariant && {
        //   borderColor: alpha(theme.palette.grey[500], 0.32),
        //   '&:hover': {
        //     backgroundColor: theme.palette.action.hover,
        //   },
        // }),

      ...(outlinedVariant && {
        backgroundColor: ownerState.bgcolor ?? theme.palette.background.default,
        color: `${theme.palette.text.primary} !important`,
        border: '1px solid',
        borderColor: ownerState.borderColor ??theme.palette.background.default,

        '&:hover': {
          borderColor: 'currentColor',
          boxShadow: '0 0 0 0.5px currentColor',
        },
      }),

      ...(ownerState.color === 'dark' && {
        backgroundColor: `${theme.palette.primary.dark} !important`,
        color: `${theme.palette.background.paper} !important`,
        '&:hover': {
          backgroundColor: `${theme.palette.grey[700]} !important`,
        },
      }),
   
    };

    const colorStyle = COLORS.map((color) => ({
      ...(ownerState.color === color && {
        // CONTAINED
        ...(containedVariant && {
          '&:hover': {
            // boxShadow: theme.customShadows[color],
          },
        }),
        // SOFT
        ...(softVariant && {
          color: theme.palette[color][lightMode ? 'dark' : 'light'],
          backgroundColor: alpha(theme.palette[color].main, 0.16),
          '&:hover': {
            backgroundColor: alpha(theme.palette[color].main, 0.32),
          },
        }),
      }),
    }));

    const disabledState = {
      [`&.${buttonClasses.disabled}`]: {
        pointerEvents: 'none',
        opacity: 0.5,
        // SOFT
        ...(softVariant && {
          backgroundColor: theme.palette.action.disabledBackground,
          color: theme.palette.text.disabled,
        }),
      },
    };

    const size = {
      ...(smallSize && {
        height: 30,
        fontSize: 13,
        paddingLeft: 8,
        paddingRight: 8,
        ...(textVariant && {
          paddingLeft: 4,
          paddingRight: 4,
        }),
      }),
      ...(mediumSize && {
        paddingLeft: 12,
        paddingRight: 12,
        ...(textVariant && {
          paddingLeft: 8,
          paddingRight: 8,
        }),
      }),
      ...(largeSize && {
        height: 48,
        fontSize: 15,
        paddingLeft: 16,
        paddingRight: 16,
        ...(textVariant && {
          paddingLeft: 10,
          paddingRight: 10,
        }),
      }),
    };

    return [defaultStyle,  disabledState, size]; // ...colorStyle, 
  };

  return {
    MuiButton: {
      styleOverrides: {
        root: ({ ownerState }) => rootStyles(ownerState),
      },
    },
  };
}
