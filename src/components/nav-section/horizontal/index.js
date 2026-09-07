import { styled } from "@mui/material/styles";
import ListItemButton from "@mui/material/ListItemButton";

export { default } from "./nav-section-horizontal";

// ----------------------------------------------------------------------
// Nav Item Component Styles
// ----------------------------------------------------------------------

export const linkStyles = (disabled) => ({
  ...(disabled && { cursor: "default" }),
});

// ----------------------------------------------------------------------
// Nav List Component Styles
// ----------------------------------------------------------------------

export const popoverPaperStyles = (openMenu) => ({
  minWidth: 160,
  ...(openMenu && {
    pointerEvents: "auto",
  }),
});

export const popoverRootStyles = {
  pointerEvents: "none",
};

// ----------------------------------------------------------------------
// Nav Section Component Styles
// ----------------------------------------------------------------------

export const navSectionStyles = (sx) => ({
  mx: "auto",
  ...sx,
});

export const StyledNavItem = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ active, open, depth, theme }) => {
  const subItem = depth !== 1;
  const opened = open && !active;

  const baseStyles = {
    item: {
      ...theme.typography.body2,
      borderRadius: 6,
      color: theme.palette.text.secondary,
      fontWeight: theme.typography.fontWeightMedium,
    },
    icon: {
      width: 22,
      height: 22,
      flexShrink: 0,
      marginRight: theme.spacing(1),
    },
    label: { textTransform: "capitalize" },
    caption: {
      marginLeft: theme.spacing(0.75),
      color: theme.palette.text.disabled,
    },
    info: {
      display: "inline-flex",
      marginLeft: theme.spacing(0.75),
    },
    arrow: {
      marginLeft: theme.spacing(0.75),
    },
  };

  return {
    // Root item
    ...(!subItem && {
      ...baseStyles.item,
      minHeight: 32,
      flexShrink: 0,
      padding: theme.spacing(0, 0.75),
      "& .icon": baseStyles.icon,
      "& .label": { ...baseStyles.label, whiteSpace: "nowrap" },
      "& .caption": baseStyles.caption,
      "& .info": baseStyles.info,
      "& .arrow": baseStyles.arrow,
      ...(active && {
        color: theme.palette.text.primary,
        backgroundColor: theme.palette.action.selected,
        fontWeight: theme.typography.fontWeightSemiBold,
      }),
      ...(opened && {
        color: theme.palette.text.primary,
        backgroundColor: theme.palette.action.hover,
      }),
    }),

    // Sub item
    ...(subItem && {
      ...baseStyles.item,
      minHeight: 34,
      padding: theme.spacing(0, 1),
      "& .icon": baseStyles.icon,
      "& .label": { ...baseStyles.label, flexGrow: 1 },
      "& .caption": baseStyles.caption,
      "& .info": baseStyles.info,
      "& .arrow": { ...baseStyles.arrow, marginRight: theme.spacing(-0.5) },
      ...(active && {
        color: theme.palette.text.primary,
        backgroundColor: theme.palette.action.selected,
        fontWeight: theme.typography.fontWeightSemiBold,
      }),
      ...(opened && {
        color: theme.palette.text.primary,
        backgroundColor: theme.palette.action.hover,
      }),
    }),
  };
});
