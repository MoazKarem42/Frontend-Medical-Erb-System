import PropTypes from 'prop-types';
import * as React from 'react';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/material/styles';
import Toolbar from '@mui/material/Toolbar';

import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';
import { bgBlur } from 'src/theme/css';
import AccountPopover from '../common/account-popover';
import NotificationPopover from '../common/notification-popover';
import { createHeaderStyles } from '../config-layout';
import LanguageSwitcher from '@/components/shared/LanguageSwitcher';

// ----------------------------------------------------------------------

function Header({ onOpenNav }) {
  const theme = useTheme();
  const settings = useSettingsContext();
  const headerStyles = createHeaderStyles(theme);

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState(null);

  const isMenuOpen = Boolean(anchorEl);
  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

  const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMobileMenuClose = () => setMobileMoreAnchorEl(null);
  const handleMenuClose = () => {
    setAnchorEl(null);
    handleMobileMenuClose();
  };
  const handleMobileMenuOpen = (event) => setMobileMoreAnchorEl(event.currentTarget);

  const menuId = 'primary-search-account-menu';
  const renderMenu = (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      id={menuId}
      keepMounted
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      open={isMenuOpen}
      onClose={handleMenuClose}
    >
      <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
      <MenuItem onClick={handleMenuClose}>My account</MenuItem>
    </Menu>
  );

  const mobileMenuId = 'primary-search-account-menu-mobile';
  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMoreAnchorEl}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      id={mobileMenuId}
      keepMounted
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      open={isMobileMenuOpen}
      onClose={handleMobileMenuClose}
    >
      {/* <MenuItem>
        <IconButton size="large" aria-label="calendar" color="inherit">
          <Iconify icon="eva:calendar-outline" />
        </IconButton>
        <p>Calendar</p>
      </MenuItem> */}
      <MenuItem>
        <IconButton size="large" aria-label="settings" color="inherit">
          <Iconify icon="eva:settings-outline" />
        </IconButton>
        <p>Settings</p>
      </MenuItem>
    </Menu>
  );

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          ...bgBlur({ color: theme.palette.background.default }),
          ...headerStyles.appBarStyles,
        }}
      >
        <Toolbar sx={headerStyles.toolbarStyles}>
          {/* Menu Button for Mobile - Before Logo */}
          {onOpenNav && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={onOpenNav}
              sx={headerStyles.mobileMenuButtonStyles}
            >
              <Iconify icon="eva:menu-fill" width={20} height={20} />
            </IconButton>
          )}

          {/* ✅ Custom Logo + Text */}
          <headerStyles.LogoBlock>
            <headerStyles.LogoImage />
            <headerStyles.LogoText>Lunixes</headerStyles.LogoText>
          </headerStyles.LogoBlock>

          {/* <headerStyles.Search className="">
            <headerStyles.SearchIconWrapper>
              <Iconify icon="eva:search-fill" />
            </headerStyles.SearchIconWrapper>
            <headerStyles.StyledInputBase
              placeholder="Search…"
              inputProps={{ "aria-label": "search" }}
            />
          </headerStyles.Search> */}

          <Box sx={{ flexGrow: 1 }} />

          <Box gap={1} sx={{ display: { xs: 'none', md: 'flex' } }} alignItems="center">
            {/* Calendar Icon */}
            {/* <IconButton
              size="medium"
              aria-label="calendar"
              color="inherit"
              sx={headerStyles.iconButtonStyles}
            >
              <Iconify icon="eva:calendar-outline" width={20} height={20} />
            </IconButton> */}

            {/* Settings Icon */}
            {/* <IconButton
              size="medium"
              aria-label="settings"
              color="inherit"
              sx={headerStyles.iconButtonStyles}
            
            >
              <Iconify icon="eva:settings-outline" width={20} height={20} />
            </IconButton> */}

            {/* Change Language */}
            <LanguageSwitcher />

            {/* Notification Popover */}
            <NotificationPopover />

            <AccountPopover />
          </Box>

          {/* Mobile Menu Button and Popovers */}
          <Box sx={{ display: { xs: 'flex', md: 'none' } }} alignItems="center" gap={1}>
            {/* Change Language */}
            <LanguageSwitcher />

            <NotificationPopover />
            <AccountPopover />
            <IconButton
              size="medium"
              aria-label="show more"
              aria-controls={mobileMenuId}
              aria-haspopup="true"
              onClick={handleMobileMenuOpen}
              color="inherit"
              sx={headerStyles.mobileMoreButtonStyles}
            >
              <Iconify icon="eva:more-vertical-fill" width={20} height={20} />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <HeaderOffset />

      {renderMobileMenu}
      {renderMenu}
    </>
  );
}

Header.propTypes = {
  onOpenNav: PropTypes.func,
};

// ✅ Spacer component
export function HeaderOffset() {
  const theme = useTheme();
  const headerStyles = createHeaderStyles(theme);
  return <Box sx={headerStyles.headerOffsetStyles} />;
}

export default Header;
