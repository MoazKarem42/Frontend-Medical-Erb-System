import PropTypes from 'prop-types';
import { Stack, Typography } from '@mui/material';

export default function PageHeader({
  title,
  rightSection,
  right,
}) {
  const actions = rightSection || right;

  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={2}
      justifyContent={{ xs: 'flex-start', md: 'space-between' }}
      alignItems={{ xs: 'flex-start', md: 'center' }}
      sx={{ width: '100%' }}
    >
      <Typography variant="h5">{title}</Typography>

      {actions && (
        <Stack
          direction="row"
          gap={1}
          alignItems="center"
          justifyContent={{ xs: 'flex-start', md: 'flex-end' }}
          flexWrap="wrap"
          sx={{ width: { xs: '100%', md: 'auto' } }}
        >
          {actions}
        </Stack>
      )}
    </Stack>
  );
}

PageHeader.propTypes = {
  title: PropTypes.string.isRequired,
  rightSection: PropTypes.node,
  right: PropTypes.node,
};
