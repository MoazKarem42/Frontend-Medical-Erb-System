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
    >
      <Typography variant="h5">{title}</Typography>

      {actions && (
        <Stack direction="row" gap={1} alignItems="center">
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