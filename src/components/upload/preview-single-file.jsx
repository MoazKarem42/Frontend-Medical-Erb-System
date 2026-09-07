import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import PropTypes from 'prop-types';

import FileThumbnail, { fileData } from '../file-thumbnail';
import Image from '../image';

// ----------------------------------------------------------------------

export default function SingleFilePreview({ file }) {
  const { name = '', preview = '', type = '' } = fileData(file);

  const isImage = type?.startsWith('image/');
  const isVideo = type?.startsWith('video/');

  return (
    <Box
      sx={{
        p: 1,
        top: 0,
        left: 0,
        width: 1,
        height: 1,
        position: 'absolute',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: (theme) => alpha(theme.palette.grey[500], 0.08),
        borderRadius: 1,
      }}
    >
      {isImage ? (
        <Image
          alt="file preview"
          src={typeof file === 'string' ? file : preview}
          sx={{
            width: 1,
            height: 1,
            objectFit: 'cover',
            borderRadius: 1,
          }}
        />
      ) : isVideo ? (
        <Box
          component="video"
          src={typeof file === 'string' ? file : preview}
          controls
          sx={{
            width: 1,
            height: 1,
            objectFit: 'contain',
            borderRadius: 1,
          }}
        />
      ) : (
        <Stack alignItems="center" spacing={1}>
          <FileThumbnail file={file} />
          Extension: {type.split('/')[1]}
          <Typography variant="caption" noWrap>
            {name}
          </Typography>
        </Stack>
      )}
    </Box>
  );
}

SingleFilePreview.propTypes = {
  file: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
};
