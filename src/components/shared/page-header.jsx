import PropTypes from 'prop-types';
import { Stack, Typography } from '@mui/material';

export default function PageHeader({
  title,
  rightSection,
}) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      justifyContent="space-between"
      alignItems="center"
    >
      <Typography variant="h5">{title}</Typography>

      <Stack direction="row" gap={1} alignItems="center">
        {rightSection}
      </Stack>
    </Stack>
  );
}

PageHeader.propTypes = {
  title: PropTypes.string.isRequired,
  right: PropTypes.node,
};
