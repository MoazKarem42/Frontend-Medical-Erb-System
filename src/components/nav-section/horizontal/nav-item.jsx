import PropTypes from "prop-types";
import { forwardRef } from "react";

import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Tooltip from "@mui/material/Tooltip";

import { RouterLink } from "src/routes/components";
import { StyledNavItem, linkStyles } from "./index";
import Iconify from "../../iconify";

// ----------------------------------------------------------------------

const NavItem = forwardRef(
  (
    {
      title,
      path,
      icon,
      info,
      disabled,
      caption,
      roles,
      open,
      depth,
      active,
      hasChild,
      externalLink,
      currentRole = "admin",
      ...other
    },
    ref
  ) => {
    const subItem = depth !== 1;

    const renderContent = (
      <StyledNavItem
        ref={ref}
        open={open}
        depth={depth}
        active={active}
        disabled={disabled}
        {...other}
      >
        {/* Icon */}
        {icon && (
          <Box component="span" className="icon">
            {icon}
          </Box>
        )}

        {/* Label */}
        {title && (
          <Box component="span" className="label">
            {title}
          </Box>
        )}

        {/* Caption Tooltip */}
        {caption && (
          <Tooltip title={caption} arrow>
            <Iconify width={16} icon="eva:info-outline" className="caption" />
          </Tooltip>
        )}

        {/* Info (e.g. badge) */}
        {info && (
          <Box component="span" className="info">
            {info}
          </Box>
        )}

        {/* Arrow (submenu) */}
        {hasChild && (
          <Iconify
            width={16}
            className="arrow"
            icon={
              subItem
                ? "eva:arrow-ios-forward-fill"
                : "eva:arrow-ios-downward-fill"
            }
          />
        )}
      </StyledNavItem>
    );

    // Hidden item by role
    if (roles && !roles.includes(currentRole)) {
      return null;
    }

    // External link
    if (externalLink)
      return (
        <Link
          href={path}
          target="_blank"
          rel="noopener"
          color="inherit"
          underline="none"
          sx={linkStyles(disabled)}
        >
          {renderContent}
        </Link>
      );

    // Internal link
    return (
      <Link
        component={RouterLink}
        href={path}
        color="inherit"
        underline="none"
        sx={linkStyles(disabled)}
      >
        {renderContent}
      </Link>
    );
  }
);

NavItem.propTypes = {
  open: PropTypes.bool,
  active: PropTypes.bool,
  path: PropTypes.string,
  depth: PropTypes.number,
  icon: PropTypes.element,
  info: PropTypes.element,
  title: PropTypes.string,
  disabled: PropTypes.bool,
  hasChild: PropTypes.bool,
  caption: PropTypes.string,
  externalLink: PropTypes.bool,
  currentRole: PropTypes.string,
  roles: PropTypes.arrayOf(PropTypes.string),
};

export default NavItem;
