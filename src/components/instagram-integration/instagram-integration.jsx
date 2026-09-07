import { useState } from 'react';
import { Button, Alert, CircularProgress, Box } from '@mui/material';
import { useSnackbar } from 'notistack';
import PropTypes from 'prop-types';
import { useAuthContext } from 'src/auth/hooks/use-auth-context';
import { useTranslate } from '@/locales';

export default function InstagramIntegration({ tenantId: tenantIdProp }) {
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslate();
  const { user } = useAuthContext();

  const tenantId = tenantIdProp || user?.user?.tenant_id || user?.user?.id;
  const appId = import.meta.env.VITE_INSTAGRAM_APP_ID || import.meta.env.VITE_META_APP_ID;

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const redirectUri = `${window.location.origin}/meta/instagram-callback`;

  const handleInstagramConnect = () => {
    if (!appId) {
      enqueueSnackbar('Instagram App ID is missing', { variant: 'error' });
      return;
    }

    if (!tenantId) {
      enqueueSnackbar('Tenant ID not available', { variant: 'error' });
      return;
    }

    setIsLoading(true);
    setError(null);

    const scopes = [
      'instagram_business_basic',
      'instagram_business_manage_messages',
     
    ].join(',');

    const authUrl =
      `https://www.instagram.com/oauth/authorize?` +
      `force_reauth=true` +
      `&client_id=${appId}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&response_type=code` +
      `&scope=${encodeURIComponent(scopes)}` +
      `&state=${encodeURIComponent(JSON.stringify({ tenant_id: tenantId, type: 'instagram' }))}`;

    window.location.href = authUrl;
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Button
        variant="contained"
        color="secondary"
        onClick={handleInstagramConnect}
        disabled={isLoading}
        startIcon={isLoading ? <CircularProgress size={20} /> : null}
      >
        {t('communication.buttons.connect_instagram')}
      </Button>
    </Box>
  );
}

InstagramIntegration.propTypes = {
  tenantId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};
