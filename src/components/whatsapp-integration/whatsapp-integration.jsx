import { useEffect, useState, useCallback } from 'react';
import { Button, Alert, CircularProgress, Box, Typography } from '@mui/material';
import { useSnackbar } from 'notistack';
import PropTypes from 'prop-types';
import { useAuthContext } from 'src/auth/hooks/use-auth-context';
import CommunicationsApiEndpoints from 'src/services/communications/api';
import { useTranslate } from '@/locales';

/**
 * WhatsAppIntegration Component
 *
 * Integrates WhatsApp Business using Meta JavaScript SDK
 * Following the official WhatsApp Embedded Signup flow.
 *
 * @param {string} tenantId - The tenant ID
 */
export default function WhatsAppIntegration({ tenantId: tenantIdProp }) {
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslate();
  const [error, setError] = useState(null);
  const [integrationStatus, setIntegrationStatus] = useState(null);
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuthContext();

  const tenantId = tenantIdProp || user?.user?.tenant_id || user?.user?.id;
  const appId = import.meta.env.VITE_META_APP_ID || import.meta.env.REACT_APP_META_APP_ID;

  /**
   * Fetch WhatsApp integration status from backend
   */
  const fetchIntegrationStatus = useCallback(async () => {
    if (!tenantId) return;

    try {
      const response = await CommunicationsApiEndpoints.getWhatsAppIntegration({
        tenant_id: tenantId,
      });
      if (response?.integration?.is_connected === true) {
        setIntegrationStatus(response.integration);
      } else {
        setIntegrationStatus(null);
      }
    } catch (err) {
      console.error('Error fetching WhatsApp integration status:', err);
    }
  }, [tenantId]);

  // Fetch status on mount
  useEffect(() => {
    fetchIntegrationStatus();
  }, [fetchIntegrationStatus]);

  /**
   * Handle OAuth callback (if using redirect flow)
   */
  // useEffect(() => {
  //   const urlParams = new URLSearchParams(window.location.search);
  //   const code = urlParams.get('code');
  //   const wabaId = urlParams.get('waba_id');
  //   const phoneNumberId = urlParams.get('phone_number_id');

  //   if (code && tenantId) {
  //     setIsLoading(true);
  //     const connectToBackend = async () => {
  //       try {
  //         await CommunicationsApiEndpoints.connectWhatsApp({
  //           tenant_id: tenantId,
  //           access_token: accessToken,
  //         });
  //         enqueueSnackbar('WhatsApp connected successfully!', { variant: 'success' });
  //         await fetchIntegrationStatus();
  //       } catch (err) {
  //         const errorMessage =
  //           err?.response?.data?.message || err?.message || 'Failed to connect WhatsApp.';
  //         setError(errorMessage);
  //         enqueueSnackbar(errorMessage, { variant: 'error' });
  //       } finally {
  //         setIsLoading(false);
  //       }
  //     };
  //     connectToBackend();
  //     window.history.replaceState({}, document.title, window.location.pathname);
  //   }
  // }, [tenantId, enqueueSnackbar, fetchIntegrationStatus]);

  /**
   * Handle WhatsApp Embedded Signup
   */
  const handleConnectWhatsApp = useCallback(() => {
    if (!window.FB) {
      enqueueSnackbar('Meta SDK is still loading, please wait a moment...', { variant: 'info' });
      return;
    }

    if (!appId || !tenantId) {
      enqueueSnackbar('Configuration error. Please contact support.', { variant: 'error' });
      return;
    }

    setIsLoading(true);
    setError(null);

    window.FB.login(
      (response) => {
        console.log('WhatsApp FB.login response:', response);

        if (!response.authResponse) {
          setIsLoading(false);
          enqueueSnackbar('WhatsApp connection cancelled or failed.', { variant: 'warning' });
          return;
        }

        console.log('WhatsApp login successful.');
        console.log('Full response: ', response);
        console.log('WhatsApp authResponse: ', response.authResponse);

        const authResponse = response.authResponse;
        const accessToken = authResponse.accessToken;
        console.log(authResponse, '  authhhhhhhh responsssse');
        if (!accessToken) {
          setIsLoading(false);
          enqueueSnackbar('Authorization failed. No access token received.', { variant: 'error' });
          return;
        }

        // Send token to backend
        handleBackendConnection(accessToken);
      },
      {
        scope: 'whatsapp_business_management,whatsapp_business_messaging,business_management',
        response_type: 'token',
        redirect_uri: 'https://www.facebook.com/connect/login_success.html',
        extras: {
          feature: 'whatsapp_embedded_signup',
        },
      }
    );
  }, [appId, tenantId, enqueueSnackbar]);

  const handleBackendConnection = async (accessToken) => {
    try {
      await CommunicationsApiEndpoints.connectWhatsApp({
        tenant_id: tenantId,
        access_token: accessToken,
      });

      enqueueSnackbar('WhatsApp connected successfully!', { variant: 'success' });
      await fetchIntegrationStatus();
    } catch (err) {
      const errorMessage =
        err?.response?.data?.message || err?.message || 'Failed to connect WhatsApp.';
      setError(errorMessage);
      enqueueSnackbar(errorMessage, { variant: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  // Early returns for config errors
  if (!appId) {
    return (
      <Alert severity="error">
        Meta App ID is not configured. Set VITE_META_APP_ID in environment.
      </Alert>
    );
  }

  if (!tenantId) {
    return <Alert severity="warning">Tenant ID is not available.</Alert>;
  }

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          flexWrap: 'wrap',

          flexDirection: 'column',
        }}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={handleConnectWhatsApp}
          disabled={isLoading}
          startIcon={isLoading ? <CircularProgress size={20} /> : null}
          sx={{
            whiteSpace: 'nowrap',
            minWidth: '160px',
          }}
        >
          {isLoading
            ? 'Connecting...'
            : integrationStatus
              ? t('communication.buttons.reconnect_whatsapp')
              : t('communication.buttons.connect_whatsapp')}
        </Button>
      </Box>
    </Box>
  );
}

WhatsAppIntegration.propTypes = {
  tenantId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};
