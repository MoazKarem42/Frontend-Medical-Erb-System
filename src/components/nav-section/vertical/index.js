import ListItemButton from "@mui/material/ListItemButton";
import { alpha, styled } from "@mui/material/styles";
import { palette } from "src/theme/palette";

export { default } from "./nav-section-vertical";

// ----------------------------------------------------------------------
// Group Component Styles
// ----------------------------------------------------------------------

export const groupSubheaderStyles = (slotProps) => ({
  fontSize: 11,
  cursor: "pointer",
  typography: "overline",
  display: "inline-flex",
  color: "text.disabled",
  mb: `${slotProps?.gap || 4}px`,
  p: (theme) => theme.spacing(2, 1, 1, 1.5),
  transition: (theme) =>
    theme.transitions.create(["color"], {
      duration: theme.transitions.duration.shortest,
    }),
  "&:hover": {
    color: "text.primary",
  },
  ...slotProps?.subheader,
});

// ----------------------------------------------------------------------
// Nav Item Component Styles
// ----------------------------------------------------------------------

export const badgeStyles = {
  display: "block",
};

export const titleContainerStyles = {
  flex: "1 1 auto",
  minWidth: 0,
};

export const linkStyles = (disabled) => ({
  ...(disabled && {
    cursor: "default",
  }),
});

export const StyledNavItem = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ active, open, depth, theme }) => {
  const subItem = depth !== 1;
  const opened = open && !active;
  const deepSubItem = Number(depth) > 2;
  const pallet = palette(theme.palette.mode);

  const noWrapStyles = {
    width: "100%",
    maxWidth: "100%",
    display: "block",
    overflow: "hidden",
    whiteSpace: "nowrap",
    textOverflow: "ellipsis",
  };

  const baseStyles = {
    item: {
      marginBottom: 6,
      borderRadius: 8,
      color:
        theme.palette.mode === "dark" ? pallet.common.white : pallet.grey[400],
      padding: theme.spacing(0.5, 1, 0.5, 1.5),
      border: "1px solid transparent",
      transition: theme.transitions.create(
        ["border-color", "background-color", "color"],
        {
          duration: theme.transitions.duration.shorter,
        }
      ),
      "&:hover": {
        // borderColor: pallet.grey[400],
        // backgroundColor: alpha(theme.palette.primary.main, 0.08),
        // color: theme.palette.primary.main,
      },
    },
    icon: {
      // width: 16,
      // height: 16,
      flexShrink: 0,
      display: "flex !important",
    },
    label: {
      ...noWrapStyles,
      ...theme.typography.body2,
      textTransform: "capitalize",
      fontWeight:
        theme.typography[active ? "fontWeightSemiBold" : "fontWeightMedium"],
      color:
        theme.palette.mode === "dark" ? pallet.common.white : pallet.grey[400],
    },
    caption: {
      ...noWrapStyles,
      ...theme.typography.caption,
      color:
        theme.palette.mode === "dark" ? pallet.grey[400] : pallet.grey[400],
    },
    info: {
      display: "inline-flex",
      marginLeft: theme.spacing(0.75),
    },
    arrow: {
      flexShrink: 0,
      marginLeft: theme.spacing(0.75),
    },
  };

  return {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    // Root item
    ...(!subItem && {
      ...baseStyles.item,
      minHeight: 44,
      "& .icon": {
        ...baseStyles.icon,
      },
      "& .sub-icon": {
        display: "none",
      },
      "& .label": {
        ...baseStyles.label,
        color:
          theme.palette.mode === "dark" ? pallet.grey[900] : pallet.grey[400],
      },
      "& .caption": {
        ...baseStyles.caption,
      },
      "& .info": {
        ...baseStyles.info,
      },
      "& .arrow": {
        ...baseStyles.arrow,
      },
      ...(active && {
        color: theme.palette.primary.main,
        borderColor:theme.palette.primary.main,
        "& .label": {
          color: theme.palette.primary.main,
        },
        "& .icon": {
          color: theme.palette.primary.main,
          display: 'flex'
        },
      }),
      ...(opened && {
        color:
          theme.palette.mode === "dark"
            ? pallet.primary.dark
            : pallet.grey[400],
      }),
    }),

    // Sub item
    ...(subItem && {
      ...baseStyles.item,
      minHeight: 36,
      position: "relative",
      paddingLeft: theme.spacing(4),
      paddingRight: theme.spacing(2),
      paddingTop: theme.spacing(0.5),
      marginLeft: theme.spacing(2),
      border: "none",
      "&:hover": {
        backgroundColor: alpha(theme.palette.primary.main, 0.08),
        color: theme.palette.primary.main,
        "& .label": {
          color: theme.palette.primary.main,
        },
        "& .icon": {
          color: theme.palette.primary.main,
        },
        "& .sub-icon:before": {
          backgroundColor: theme.palette.primary.main,
          borderColor: theme.palette.primary.main,
        },
      },
      // Vertical connecting line
      "&:before": {
        content: '""',
        position: "absolute",
        left: theme.spacing(2.5),
        top: 0,
        bottom: 0,
        width: "1px",
        backgroundColor: theme.palette.divider,
      },
      // Horizontal connecting line
      "&:after": {
        content: '""',
        position: "absolute",
        left: theme.spacing(2.5),
        top: "50%",
        width: theme.spacing(1.5),
        height: "1px",
        backgroundColor: theme.palette.divider,
      },
      "&:last-child:before": {
        height: "50%",
      },
      "& .icon": {
        ...baseStyles.icon,
      },
      "& .sub-icon": {
        ...baseStyles.icon,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        zIndex: 2,
        marginLeft: theme.spacing(0.5),
        "&:before": {
          content: '""',
          width: 6,
          height: 6,
          borderRadius: "50%",
          backgroundColor: theme.palette.divider,
          border: `2px solid ${theme.palette.background.paper}`,
          transition: theme.transitions.create(
            ["background-color", "border-color"],
            {
              duration: theme.transitions.duration.shorter,
            }
          ),
          ...(active && {
            backgroundColor: theme.palette.primary.main,
            borderColor: theme.palette.primary.main,
          }),
        },
      },
      "& .label": {
        ...baseStyles.label,
        color:
          theme.palette.mode === "dark"
            ? pallet.common.white
            : pallet.grey[400],
        ...(active && {
          color: theme.palette.primary.main,
        }),
      },
      "& .caption": {
        ...baseStyles.caption,
      },
      "& .info": {
        ...baseStyles.info,
      },
      "& .arrow": {
        ...baseStyles.arrow,
      },
      ...(active && {
        color: theme.palette.primary.main,
        "& .label": {
          color: theme.palette.primary.main,
        },
        "& .icon": {
          color: theme.palette.primary.main,
        },
        "& .sub-icon:before": {
          backgroundColor: theme.palette.primary.main,
          borderColor: theme.palette.primary.main,
        },
      }),
    }),

    // Deep sub item
    ...(deepSubItem && {
      paddingLeft: `${theme.spacing(Number(depth) + 2)} !important`,
      marginLeft: `${theme.spacing(Number(depth) - 1)} !important`,
      "&:before": {
        left: `${theme.spacing(Number(depth) + 1.5)} !important`,
      },
      "&:after": {
        left: `${theme.spacing(Number(depth) + 1.5)} !important`,
      },
    }),
  };
});
