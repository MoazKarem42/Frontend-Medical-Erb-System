import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { ForbiddenIllustration } from 'src/assets/illustrations';

import CompactLayout from 'src/layouts/compact';

// ----------------------------------------------------------------------

export default function View403() {
  return (
    <CompactLayout>
      <Typography variant="h3" sx={{ mb: 2 }}>
        No permission
      </Typography>

      <Typography sx={{ color: 'text.secondary' }}>
        The page you&#39;re trying access has restricted access.
        <br />
        Please refer to your system administrator
      </Typography>

      <ForbiddenIllustration sx={{ height: 260, my: { xs: 5, sm: 10 } }} />

      <Button component={RouterLink} href="/" size="large" color="inherit" variant="contained">
        Go to Home
      </Button>
    </CompactLayout>
  );
}
