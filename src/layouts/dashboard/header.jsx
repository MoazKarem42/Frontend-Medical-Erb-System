import * as React from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Menu from '@mui/material/Menu';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';

import { bgBlur } from 'src/theme/css';

import Iconify from 'src/components/iconify';
import LanguageSwitcher from 'src/components/shared/LanguageSwitcher';

import { createHeaderStyles } from '../config-layout';
import AccountPopover from '../common/account-popover';
import NotificationPopover from '../common/notification-popover';

// ----------------------------------------------------------------------

function Header({ onOpenNav }) {
  const theme = useTheme();
  const headerStyles = createHeaderStyles(theme);

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState(null);

  const isMenuOpen = Boolean(anchorEl);
  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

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

          <headerStyles.LogoBlock>
            <headerStyles.LogoImage />
            <headerStyles.LogoText 
            sx={{
                display: { xs: 'none', sm: 'block' }
              }}
            >MedFlow</headerStyles.LogoText>
          </headerStyles.LogoBlock>

          <Box sx={{ flexGrow: 1 }} />

          <Box gap={1} sx={{ display: { xs: 'none', md: 'flex' } }} alignItems="center">
            <LanguageSwitcher />

            <NotificationPopover />

            <AccountPopover />
          </Box>

          <Box sx={{ display: { xs: 'flex', md: 'none' } }} alignItems="center" gap={1}>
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

export function HeaderOffset() {
  const theme = useTheme();
  const headerStyles = createHeaderStyles(theme);
  return <Box sx={headerStyles.headerOffsetStyles} />;
}

export default Header;
