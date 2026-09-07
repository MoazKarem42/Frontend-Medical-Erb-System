import PropTypes from "prop-types";
import { useEffect } from "react";

import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Stack from "@mui/material/Stack";

import { usePathname } from "src/routes/hooks";

import { useMockedUser } from "src/hooks/use-mocked-user";
import { useResponsive } from "src/hooks/use-responsive";

import { NavSectionVertical } from "src/components/nav-section";
import Scrollbar from "src/components/scrollbar";

import NavToggleButton from "../common/nav-toggle-button";
import { NAV } from "../config-layout";
import ToggleMode from "./toggle-mode";

// ----------------------------------------------------------------------

export default function NavVertical({ navData, openNav, onCloseNav }) {
  const { user } = useMockedUser();

  const pathname = usePathname();

  const lgUp = useResponsive("up", "lg");

  useEffect(() => {
    if (openNav) {
      onCloseNav();
    }
  }, [pathname]);

  const renderContent = (
    <Scrollbar
      sx={{
        // height: '95%',
        height: 1,
        "& .simplebar-content": {
          height: 1,
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      {/* <Logo openNav={openNav} sx={{ mt: 3, ml: 4, mb: 1 }} /> */}

      <NavSectionVertical
        data={navData}
        slotProps={{
          currentRole: user?.role,
        }}
      />

      {/* <Box sx={{ flexGrow: 1 }} /> */}

      <ToggleMode />
    </Scrollbar>
  );

  return (
    <Box
      sx={{
        flexShrink: { lg: 0 },
        width: { lg: NAV.W_VERTICAL },
        bgcolor: 'background.paper'
      }}
    >
      <NavToggleButton />

      {lgUp ? (
        <Stack
          sx={{
            height: 1,
            position: "fixed",
            width: NAV.W_VERTICAL,
            pb:'3rem'
            // borderRight: (theme) => `dashed 1px ${theme.palette.divider}`,
          }}
        >
          {renderContent}
        </Stack>
      ) : (
        <Drawer
          open={openNav}
          onClose={onCloseNav}
          PaperProps={{
            sx: {
              width: NAV.W_VERTICAL,
            },
          }}
        >
          {renderContent}
        </Drawer>
      )}
    </Box>
  );
}

NavVertical.propTypes = {
  openNav: PropTypes.bool,
  onCloseNav: PropTypes.func,
};
