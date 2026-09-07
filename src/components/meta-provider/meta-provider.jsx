import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Box, CircularProgress, Typography } from '@mui/material';

export default function MetaSDKProvider({ children }) {
  const [sdkLoaded, setSdkLoaded] = useState(false);
  const appId = import.meta.env.VITE_META_APP_ID;

  useEffect(() => {
    if (!appId) {
      console.error('VITE_META_APP_ID missing!');
      return;
    }

    if (!document.getElementById('fb-root')) {
      const div = document.createElement('div');
      div.id = 'fb-root';
      document.body.appendChild(div);
    }

    if (window.FB) {
      window.FB.init({
        appId,
        cookie: true,
        xfbml: false,
        version: 'v24.0',
      });
      setSdkLoaded(true);
      return;
    }

    window.fbAsyncInit = function () {
      window.FB.init({
        appId,
        cookie: true,
        xfbml: false,
        version: 'v24.0',
      });
      setSdkLoaded(true);
      console.log('Meta SDK loaded and initialized');
    };

    if (!document.getElementById('facebook-jssdk')) {
      const script = document.createElement('script');
      script.id = 'facebook-jssdk';
      script.src = 'https://connect.facebook.net/en_US/sdk.js';
      script.async = true;
      script.defer = true;
      script.onload = () => console.log('SDK script loaded');
      script.onerror = () => console.error('SDK failed to load');
      document.body.appendChild(script);
    }
  }, [appId]);

  if (!sdkLoaded) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading Meta SDK...</Typography>
      </Box>
    );
  }

  return <>{children}</>;
}

MetaSDKProvider.propTypes = {
  children: PropTypes.node.isRequired,
};