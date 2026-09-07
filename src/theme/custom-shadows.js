import { alpha } from '@mui/material/styles';

// ----------------------------------------------------------------------

export function customShadows(mode, palette) {
  // Use palette parameter instead of useTheme hook
  // This function is called from useMemo, so we can't use hooks here
  const grey = palette?.grey || { 500: '#9e9e9e' };
  const common = palette?.common || { black: '#000000' };
  const primary = palette?.primary || { main: '#1976d2' };
  const info = palette?.info || { main: '#0288d1' };
  const secondary = palette?.secondary || { main: '#9c27b0' };
  const success = palette?.success || { main: '#2e7d32' };
  const warning = palette?.warning || { main: '#ed6c02' };
  const error = palette?.error || { main: '#d32f2f' };

  const color = mode === 'light' ? grey[500] : common.black;

  const transparent = alpha(color, 0.16);

  return {
    z1: `0 1px 2px 0 ${transparent}`,
    z4: `0 4px 8px 0 ${transparent}`,
    z8: `0 8px 16px 0 ${transparent}`,
    z12: `0 12px 24px -4px ${transparent}`,
    z16: `0 16px 32px -4px ${transparent}`,
    z20: `0 20px 40px -4px ${transparent}`,
    z24: `0 24px 48px 0 ${transparent}`,
    //
    card: `0 0 2px 0 ${alpha(color, 0.2)}, 0 12px 24px -4px ${alpha(color, 0.12)}`,
    dropdown: `0 0 2px 0 ${alpha(color, 0.24)}, -20px 20px 40px -4px ${alpha(color, 0.24)}`,
    dialog: `-40px 40px 80px -8px ${alpha(common.black, 0.24)}`,
    //
    primary: `0 8px 16px 0 ${alpha(primary.main, 0.24)}`,
    info: `0 8px 16px 0 ${alpha(info.main, 0.24)}`,
    secondary: `0 8px 16px 0 ${alpha(secondary.main, 0.24)}`,
    success: `0 8px 16px 0 ${alpha(success.main, 0.24)}`,
    warning: `0 8px 16px 0 ${alpha(warning.main, 0.24)}`,
    error: `0 8px 16px 0 ${alpha(error.main, 0.24)}`,
  };
}
