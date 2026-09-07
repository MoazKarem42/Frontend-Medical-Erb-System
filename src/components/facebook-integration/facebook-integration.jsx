import { useState, useCallback } from 'react';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

import { useSnackbar } from 'notistack';
import PropTypes from 'prop-types';
import { useAuthContext } from 'src/auth/hooks/use-auth-context';
import CommunicationsApiEndpoints from 'src/services/communications/api';
import FacebookPageSelectPopup from './facebook-page-select-popup';
import { useTranslate } from '@/locales';

export default function FacebookIntegration({ tenantId: tenantIdProp }) {
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslate();
  const { user } = useAuthContext();
  const tenantId = tenantIdProp || user?.user?.tenant_id || user?.user?.id;
  const appId = import.meta.env.VITE_META_APP_ID;
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pages, setPages] = useState([]);
  const [selectedPage, setSelectedPage] = useState(null);

  const [userAccessToken, setUserAccessToken] = useState(null);

  const handleFacebookLogin = useCallback(() => {
    console.group(':large_blue_circle: FB Login Process Started');
    console.log('Tenant ID:', tenantId);
    console.log('Meta App ID:', appId);
    console.log('FB SDK Available:', !!window.FB);
    console.groupEnd();
    if (!window.FB) {
      console.error(':x: FB SDK not loaded');
      enqueueSnackbar('Meta SDK is still loading, please wait a moment...', { variant: 'info' });
      return;
    }
    setIsLoading(true);
    setError(null);
    window.FB.login(
      (response) => {
        console.group(':large_green_circle: FB.login Response');
        console.log('Full Response:', response);
        console.log('Auth Response:', response.authResponse);
        console.log('Status:', response.status);
        if (response.authResponse) {
          console.log(':white_check_mark: User Access Token:', response.authResponse.accessToken);
          console.log('User ID:', response.authResponse.userID);
          console.log('Token Expires In:', response.authResponse.expiresIn, 'seconds');
          console.log('Granted Scopes:', response.authResponse.grantedScopes);
        } else {
          console.warn(':warning: No authResponse - user cancelled or error occurred');
        }
        console.groupEnd();
        setIsLoading(false);
        if (!response.authResponse) {
          enqueueSnackbar('Facebook login cancelled or failed', { variant: 'warning' });
          return;
        }
        const accessToken = response.authResponse.accessToken;
        setUserAccessToken(accessToken);
        console.group(':large_blue_circle: Fetching Pages from Backend');
        console.log('Calling API with:', {
          tenant_id: tenantId,
          access_token: accessToken.substring(0, 20) + '...', // Log partial token for security
        });
        console.groupEnd();
        CommunicationsApiEndpoints.listFacebookPages({
          tenant_id: tenantId,
          access_token: accessToken,
        })
          .then((res) => {
            console.group(':large_green_circle: Backend Response - List Pages');
            console.log('Full Response:', res);
            console.log('Number of Pages:', res.pages?.length || 0);
            if (res.pages && res.pages.length > 0) {
              res.pages.forEach((page, index) => {
                console.group(`:page_facing_up: Page ${index + 1}: ${page.name}`);
                console.log('Page ID:', page.id);
                console.log('Page Name:', page.name);
                console.log('Page Access Token:', page.access_token?.substring(0, 20) + '...');
                console.log('Tasks/Permissions:', page.tasks);
                console.log('Full Page Object:', page);
                console.groupEnd();
              });
            } else {
              console.warn(':warning: No pages returned from backend');
            }
            console.groupEnd();
            setPages(res.pages || []);
            enqueueSnackbar('Pages loaded successfully', { variant: 'success' });
          })
          .catch((err) => {
            console.group(':x: Backend Error - List Pages');
            console.error('Error Object:', err);
            console.error('Error Message:', err.message);
            console.error('Error Response:', err.response?.data);
            console.error('Error Status:', err.response?.status);
            console.groupEnd();
            setError('Failed to fetch Facebook pages');
          });
      },
      {
        // "pages_manage_posts",  "pages_read_engagement",  "pages_manage_engagement",  "pages_read_user_content",    "read_insights"

        scope:
          'pages_show_list,pages_messaging'
        // 'pages_show_list,pages_messaging,pages_manage_metadata,ads_management,ads_read,pages_manage_posts,pages_read_engagement,pages_manage_engagement,pages_read_user_content,read_insights',
        // scope: 'pages_show_list,pages_messaging,pages_manage_metadata,ads_management,ads_read,pages_manage_posts,pages_read_engagement,pages_manage_engagement,pages_read_user_content,read_insights'
      }
    );
  }, [tenantId, enqueueSnackbar, appId]);
  const handleConnectPage = async () => {
    if (!selectedPage) {
      console.warn(':warning: No page selected');
      enqueueSnackbar('Please select a page', { variant: 'warning' });
      return;
    }
    console.group(':large_blue_circle: Connecting Page to Backend');
    console.log('Selected Page:', selectedPage);
    console.log('Payload:', {
      tenant_id: tenantId,
      page_id: selectedPage.id,
      page_name: selectedPage.name,
      page_access_token: selectedPage.access_token?.substring(0, 20) + '...',
    });
    console.groupEnd();
    setIsLoading(true);
    try {
      const response = await CommunicationsApiEndpoints.connectFacebookPage({
        tenant_id: tenantId,
        page_id: selectedPage.id,
        page_name: selectedPage.name,
        page_access_token: selectedPage.access_token,
        user_access_token: userAccessToken,
      });
      console.group(':large_green_circle: Backend Response - Connect Page');
      console.log('Response:', response);
      console.log('Success:', response.success);
      console.groupEnd();
      enqueueSnackbar('Facebook Page connected successfully', { variant: 'success' });
      setPages([]);
      setSelectedPage(null);
    } catch (err) {
      console.group(':x: Backend Error - Connect Page');
      console.error('Error Object:', err);
      console.error('Error Message:', err.message);
      console.error('Error Response:', err.response?.data);
      console.error('Error Status:', err.response?.status);
      console.groupEnd();
      setError('Failed to connect Facebook page');
    } finally {
      setIsLoading(false);
    }
  };
  const handlePageSelect = (pageId) => {
    const page = pages.find((p) => p.id === pageId);
    console.group(':pushpin: Page Selected');
    console.log('Page ID:', pageId);
    console.log('Page Object:', page);
    console.groupEnd();
    setSelectedPage(page);
  };
  console.log(':art: Component Render - Current State:', {
    tenantId,
    appId,
    isLoading,
    error,
    pagesCount: pages.length,
    selectedPageId: selectedPage?.id,
  });
  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <Button variant="contained" onClick={handleFacebookLogin} disabled={isLoading}>
        {isLoading ? <CircularProgress size={20} /> : t('communication.buttons.connect_facebook')}
      </Button>
      <FacebookPageSelectPopup
        open={pages.length > 0}
        handleClose={() => {
          setPages([]);
          setSelectedPage(null);
        }}
        pages={pages}
        selectedPage={selectedPage}
        onPageSelect={handlePageSelect}
        onSavePage={handleConnectPage}
        isLoading={isLoading}
      />
    </Box>
  );
}
FacebookIntegration.propTypes = {
  tenantId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};
