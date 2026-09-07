import { useTheme } from "@emotion/react";
import { Stack, Switch, Typography } from "@mui/material";
import Iconify from "src/components/iconify";
import { useSettingsContext } from "src/components/settings";
import {
  toggleModeContainerStyles,
  toggleModeSwitchStyles,
} from "../config-layout";
import AccountSettingsApiEndpoints from "src/services/account-settings/api";
import { queryClient } from "src/utils/react-query";
import { useCallback, useEffect, useRef } from "react";
import { useUserAppearance } from "@/hooks/useUserAppearance";
import { THEMES, DEFAULT_THEME, getThemeColors } from "@/constants/themes";
import { useCrmColorContext } from "src/contexts/crm-color-context";
import { useTranslation } from "react-i18next";

const ToggleMode = () => {
  const settings = useSettingsContext();
  const theme = useTheme();
  const { appearanceData } = useUserAppearance();
  const { updatePreviewColor, updatePreviewBackgroundColor } = useCrmColorContext();
  const hasInitialized = useRef(false);
  const {t} = useTranslation()

  // Sync Material UI theme with appearance settings on load
  useEffect(() => {
    if (appearanceData?.appearance && !hasInitialized.current) {
      const a = appearanceData.appearance;
      if (a.theme_mode && a.theme_mode !== 'system') {
        settings.onUpdate("themeMode", a.theme_mode);
      } else if (a.theme_mode === 'system') {
        const systemMode = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        settings.onUpdate("themeMode", systemMode);
      }
      hasInitialized.current = true;
    }
  }, [appearanceData, settings]);

  const handleThemeModeChange = useCallback(async (newMode) => {
    try {
      const formData = new FormData();
      formData.append('theme_mode', newMode);
      
      // Get current theme from appearance data and update colors
      if (appearanceData?.appearance) {
        const a = appearanceData.appearance;
        const currentPrimaryColor = a.primary_color;
        const currentBackgroundColor = a.background_color;
        
        // Determine current mode to detect theme correctly
        const currentMode = a.theme_mode === 'system' 
          ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
          : (a.theme_mode || 'light');
        
        // Find which theme matches the current colors (in current mode)
        let detectedTheme = DEFAULT_THEME;
        for (const [themeName, theme] of Object.entries(THEMES)) {
          if (
            theme[currentMode].primary_color === currentPrimaryColor &&
            theme[currentMode].background_color === currentBackgroundColor
          ) {
            detectedTheme = themeName;
            break;
          }
        }
        
        // Get colors for the new mode using the detected theme
        const colors = getThemeColors(detectedTheme, newMode);
        formData.append('primary_color', colors.primary_color);
        formData.append('background_color', colors.background_color);
        
        updatePreviewColor(colors.primary_color);
        updatePreviewBackgroundColor(colors.background_color);
      }
      
      await AccountSettingsApiEndpoints.updateUserAppearance(formData);
      queryClient.invalidateQueries({ queryKey: ['user-appearance'] });
    } catch (error) {
      console.error('Error updating theme mode:', error);
    }
  }, [appearanceData, updatePreviewColor, updatePreviewBackgroundColor]);

  const handleSwitchChange = (e) => {
    const newMode = e.target.checked ? "dark" : "light";
    settings.onUpdate("themeMode", newMode);
    handleThemeModeChange(newMode);
  };

  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      spacing={1}
      mt={3}
      mb={3}
      p={1.5}
      sx={toggleModeContainerStyles}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        spacing={1}
      >
        <Iconify icon="material-symbols:nightlight-outline" />
        <Typography variant="body2" fontWeight={500} color="text.primary">
         {t('common.darkMode')}
        </Typography>
      </Stack>

      <Switch
        checked={settings.themeMode === "dark"}
        onChange={handleSwitchChange}
        sx={toggleModeSwitchStyles}
      />
      {/* <BaseOptions
          value={settings.themeMode}
          onChange={(newValue) => settings.onUpdate('themeMode', newValue)}
          options={['light', 'dark']}
          icons={['sun', 'moon']}
        /> */}
    </Stack>
  );
};

export default ToggleMode;
