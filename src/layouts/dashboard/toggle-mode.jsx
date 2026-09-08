import { useTheme } from "@emotion/react";
import { Stack, Switch, Typography } from "@mui/material";
import Iconify from "src/components/iconify";
import { useSettingsContext } from "src/components/settings";
import {
  toggleModeContainerStyles,
  toggleModeSwitchStyles,
} from "../config-layout";
import { useTranslation } from "react-i18next";

const ToggleMode = () => {
  const settings = useSettingsContext();
  const theme = useTheme();
  const { t } = useTranslation();

  const handleSwitchChange = (e) => {
    const newMode = e.target.checked ? "dark" : "light";
    settings.onUpdate("themeMode", newMode);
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
    </Stack>
  );
};

export default ToggleMode;