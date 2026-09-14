import PropTypes from 'prop-types';
import { forwardRef } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

import { RouterLink } from 'src/routes/components';
import { useTheme } from '@mui/material';

// ----------------------------------------------------------------------

const Logo = forwardRef(({ disabledLink = false, openNav, sx, ...other }, ref) => {
  const theme = useTheme();
  const fallbackLogo = theme.palette.mode === 'dark' ? '/logo/logo.svg' : '/logo/logo-white.svg';
  const logo = (
    <Box
      ref={ref}
      component="div"
      sx={{
        width: openNav === false ? '100px' : 75,
        height: { xs: 'auto', sm: '20%', md: 'auto' },
        display: 'inline-flex',
        ...sx,
      }}
      {...other}
    >
      <img src={fallbackLogo} alt="logo" loading="lazy" />
    </Box>
  );

  if (disabledLink) {
    return logo;
  }

  return (
    <Link component={RouterLink} href="/" sx={{ display: 'contents' }}>
      {logo}
    </Link>
  );
});

Logo.propTypes = {
  disabledLink: PropTypes.bool,
  openNav: PropTypes.bool,
  sx: PropTypes.object,
};

export default Logo;
