import { Stack, Typography } from '@mui/material';
import { useRouter } from 'src/routes/hooks';
import Iconify from '../iconify';

const BackHead = ({ handleBack, title, sx }) => {
  const router = useRouter();

  return (
    <Stack direction="row" alignItems="center" gap={0.5} sx={{ mb: 2, ...sx }}>
      <Iconify
        onClick={() => (handleBack ? handleBack() : router.back())}
        icon="eva:arrow-ios-back-fill"
        width={12}
        sx={{
          cursor: 'pointer',
        }}
        className="arrow-icon"
      />
      <Typography variant="body2" fontWeight={600}>
        {title ?? 'Back'}
      </Typography>
    </Stack>
  );
};

export default BackHead;
