import merge from 'lodash/merge';
import PropTypes from 'prop-types';
import { useMemo } from 'react';

import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';

import { useSettingsContext } from 'src/components/settings';
import { useCrmColorContext } from 'src/contexts/crm-color-context';
import { useLocales } from 'src/locales';

// system
import { palette } from './palette';
import { shadows } from './shadows';
import { typography } from './typography';
// options
import { customShadows } from './custom-shadows';
import { createContrast } from './options/contrast';
import { createPresets } from './options/presets';
import RTL from './options/right-to-left';
import { componentsOverrides } from './overrides';

// ----------------------------------------------------------------------

export default function ThemeProvider({ children }) {
  const { currentLang } = useLocales();
  const settings = useSettingsContext();
  const { previewColor, previewBackgroundColor } = useCrmColorContext();

  const presets = createPresets(settings.themeColorPresets);
  const contrast = createContrast(settings.themeContrast, settings.themeMode);

  const memoizedValue = useMemo(
    () => {
      const basePalette = palette(settings.themeMode);
      
      // Get the primary color (preview color or default)
      const primaryMainColor = previewColor || (presets.palette?.primary?.main) 
                  || (contrast.palette?.primary?.main) 
                  || basePalette.primary.main;
      
      // Get the background color (preview background color or default)
      // Only update background.paper, keep background.default as default
      const backgroundPaper = previewBackgroundColor || basePalette.background.paper;
      
      return {
        palette: {
          ...basePalette,
          primary: {
            ...basePalette.primary,          // keep full definition
            // ...(presets.palette?.primary ?? {}),
            ...(contrast.palette?.primary ?? {}),
            // ✅ Use preview color if available, otherwise use defaults
            main: primaryMainColor,
            light: (presets.palette?.primary?.light) 
                   || (contrast.palette?.primary?.light) 
                   || basePalette.primary.light,
            dark: (presets.palette?.primary?.dark) 
                  || (contrast.palette?.primary?.dark) 
                  || basePalette.primary.dark,
            contrastText: (presets.palette?.primary?.contrastText) 
                          || (contrast.palette?.primary?.contrastText) 
                          || basePalette.primary.contrastText,
          },
          
          secondary: {
            ...basePalette.secondary,
            ...presets.palette?.secondary,
            ...contrast.palette?.secondary,
          },
          
          // Update background.paper only (background.default stays as default)
          background: {
            ...basePalette.background,
            paper: backgroundPaper,
          },
          // same for success, warning, etc if needed
        },
        customShadows: {
          ...customShadows(settings.themeMode, basePalette),
          ...presets.customShadows,
        },
        direction: settings.themeDirection,
        shadows: shadows(settings.themeMode),
        shape: { borderRadius: 8 },
        typography,
      };
    },
    [
      settings.themeMode,
      settings.themeDirection,
      presets.palette,
      presets.customShadows,
      contrast.palette,
      previewColor,
      previewBackgroundColor,
    ]
  );

  // ✅ Build theme with overrides inside useMemo
  const theme = useMemo(() => {
    const baseTheme = createTheme(memoizedValue);

    return createTheme(baseTheme, {
      components: merge(
        componentsOverrides(baseTheme),
        contrast.components
      ),
    });
  }, [memoizedValue, contrast.components]);

  // ✅ Add locale adjustments
  const themeWithLocale = useMemo(
    () => createTheme(theme, currentLang.systemValue),
    [currentLang.systemValue, theme]
  );

  return (
    <MuiThemeProvider theme={themeWithLocale}>
      <RTL themeDirection={settings.themeDirection}>
        <CssBaseline />
        {children}
      </RTL>
    </MuiThemeProvider>
  );
}

ThemeProvider.propTypes = {
  children: PropTypes.node,
};