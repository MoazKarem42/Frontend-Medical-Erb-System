import InputBase from '@mui/material/InputBase';
import { alpha, styled } from '@mui/material/styles';

import { palette } from 'src/theme/palette';
import { useUserAppearance } from '@/hooks/useUserAppearance';
export const HEADER = {
  H_MOBILE: 64,
  H_DESKTOP: 52,
  H_DESKTOP_OFFSET: 52 - 16,
};

export const NAV = {
  W_VERTICAL: 280,
  W_MINI: 88,
};
export function createHeaderStyles(theme) {
  const pallet = palette(theme.palette.mode);

  const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    border: `1px solid ${alpha(theme.palette.common.black, 0.15)}`,
    '&:hover': {
      backgroundColor: alpha(theme.palette.common.white, 0.25),
      border: `1px solid ${alpha(theme.palette.common.white, 0.5)}`,
    },
    marginRight: theme.spacing(2),
    marginLeft: theme.spacing(12),
    width: '400px',
    [theme.breakpoints.down('sm')]: {
      marginLeft: 0,
      width: '100%',
    },
  }));

  const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }));

  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
      padding: theme.spacing(1, 1, 1, 0),
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create('width'),
      width: '100%',
      [theme.breakpoints.up('md')]: {
        width: '20ch',
      },
    },
  }));

  const LogoBlock = styled('div')({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    width: '209px',
    height: '28px',
  });

  const { appearanceData } = useUserAppearance();

  const fallbackLogo = theme.palette.mode === 'dark' ? '/logo/logo-white.png' : '/logo/logo.png';

  const logoImage = appearanceData?.appearance?.logo_url || fallbackLogo;

  const LogoImage = styled('div')({
    width: '100px',
    height: '40px',
    background: `url(${logoImage}) no-repeat center center / contain`,
    margin: '0 -1px',
  });

  const LogoText = styled('span')(({ theme }) => ({
    whiteSpace: 'nowrap',
    fontFamily: 'Vermin Vibes V, sans-serif',
    fontStyle: 'normal',
    fontWeight: 400,
    fontSize: '15px',
    lineHeight: '100%',
    display: 'flex',
    alignItems: 'center',
    textAlign: 'center',
    verticalAlign: 'middle',
    letterSpacing: '0.08em',
    color: theme.palette.mode === 'dark' ? pallet.common.white : pallet.text.primary,
    marginLeft: '8px',
    [theme.breakpoints.down('sm')]: {
      whiteSpace: 'normal',
      lineHeight: '1.2',
      fontSize: '12px',
      width: '80px',
      textAlign: 'left',
    },
  }));

  const iconButtonStyles = {
    border: `1px solid ${alpha(theme.palette.common.black, 0.2)}`,
    borderRadius: '50%',
    margin: '0 4px',
    width: 36,
    height: 36,
    '&:hover': {
      border: `1px solid ${alpha(theme.palette.common.white, 0.4)}`,
      backgroundColor: alpha(theme.palette.common.white, 0.1),
    },
  };

  const appBarStyles = {
    width: '100%',
    height: HEADER.H_DESKTOP,
    top: 0,
    left: 0,
    zIndex: theme.zIndex.appBar + 1,
    borderBottom: `1px solid ${theme.palette.divider}`,
    bgcolor: 'background.paper',
  };

  const toolbarStyles = {
    minHeight: `${HEADER.H_DESKTOP}px !important`,
    // minHeight: "52px !important",
  };

  const mobileMenuButtonStyles = {
    mr: 2,
    display: { xs: 'block', lg: 'none' },
    width: 36,
    height: 36,
  };

  const mobileMoreButtonStyles = {
    width: 36,
    height: 36,
  };

  const headerOffsetStyles = {
    height: HEADER.H_DESKTOP,
  };

  return {
    Search,
    SearchIconWrapper,
    StyledInputBase,
    LogoBlock,
    LogoImage,
    LogoText,
    iconButtonStyles,
    appBarStyles,
    toolbarStyles,
    mobileMenuButtonStyles,
    mobileMoreButtonStyles,
    headerOffsetStyles,
  };
}

// ----------------------------------------------------------------------
// Toggle Mode Component Styles
// ----------------------------------------------------------------------

export const toggleModeContainerStyles = {
  border: '1px solid',
  borderColor: 'system.greyLight',
  borderRadius: 1,
};

export const toggleModeSwitchStyles = {
  '&.MuiSwitch-root': {
    padding: 0,
    height: '20px',
    width: '34px',
    '& .MuiSwitch-thumb': {
      width: '9px',
      height: '9px',
    },
    '& .MuiButtonBase-root': {
      height: '100%',
      padding: '5px',
    },
  },
};
