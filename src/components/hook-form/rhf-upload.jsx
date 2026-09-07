import PropTypes from 'prop-types';
import { Controller, useFormContext } from 'react-hook-form';

import FormHelperText from '@mui/material/FormHelperText';

import { alpha, Box } from '@mui/material';
import { Upload, UploadAvatar, UploadBox } from '../upload';

// ----------------------------------------------------------------------

export function RHFUploadAvatar({ name, ...other }) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div>
          <UploadAvatar error={!!error} file={field.value} {...other} />

          {!!error && (
            <FormHelperText error sx={{ px: 2, textAlign: 'center' }}>
              {error.message}
            </FormHelperText>
          )}
        </div>
      )}
    />
  );
}

RHFUploadAvatar.propTypes = {
  name: PropTypes.string,
};

// ----------------------------------------------------------------------

export function RHFUploadBox({ name, value, sx, ...other }) {
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          width="100%"
          sx={{
            borderRadius: 1,
            minHeight: 150,
            bgcolor: (theme) => alpha(theme.palette.grey[500], 0.08),
            border: (theme) => `dashed 1px ${alpha(theme.palette.grey[500], 0.16)}`,
            backgroundImage: () => `url(${value?.preview ?? value ?? field.value?.preview})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative',
            overflow: 'hidden',
            '&:after': {
              content: '""',
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              bgcolor: 'rgba(0,0,0,0.2)',
              zIndex: 1,
              opacity: 0,
              transition: 'opacity 0.3s ease-in-out',
            },
            '&:hover': {
              '&:after': {
                opacity: 1,
              },
              '& >div': {
                opacity: 1,
              },
            },
            ...sx,
          }}
        >
          <Box
            sx={{
              zIndex: 2,
              opacity: field.value?.preview && 0,
              transition: 'opacity 0.3s ease-in-out',
            }}
          >
            <UploadBox file={field.value} error={!!error} {...other} />
          </Box>
        </Box>
      )}
    />
  );
}

RHFUploadBox.propTypes = {
  name: PropTypes.string,
  value: PropTypes.string,
  sx: PropTypes.object,
};

// ----------------------------------------------------------------------

export function RHFUpload({ name, multiple, helperText, sx, hideFiles = false, isOffer, ...other }) {
  const { control } = useFormContext();

  return (
    <Box sx={sx}>
      <Controller
        name={name}
        control={control}
        sx={sx}
        render={({ field, fieldState: { error } }) =>
          multiple ? (
            <Upload
              multiple
              accept={{ 'image/*': [] }}
              files={!hideFiles && field.value}
              error={!!error}
              helperText={
                (!!error || helperText) && (
                  <FormHelperText error={!!error} sx={{ px: 2 }}>
                    {error ? error?.message : helperText}
                  </FormHelperText>
                )
              }
              {...other}
            />
          ) : (
            <Upload
              accept={{ 'image/*': [] }}
              file={field.value}
              error={!!error}
              helperText={
                (!!error || helperText) && (
                  <FormHelperText error={!!error} sx={{ px: 2 }}>
                    {error ? error?.message : helperText}
                  </FormHelperText>
                )
              }
              {...other}
            />
          )
        }
      />
    </Box>
  );
}

RHFUpload.propTypes = {
  helperText: PropTypes.string,
  multiple: PropTypes.bool,
  name: PropTypes.string,
};
