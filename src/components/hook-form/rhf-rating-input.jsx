import PropTypes from 'prop-types';
import { Controller, useFormContext } from 'react-hook-form';

import Iconify from '@/components/iconify';
import {
    Box,
    FormControl,
    FormHelperText,
    InputLabel,
    Rating,
    useTheme,
} from '@mui/material';
import { LabelStyles } from './styles';

// ----------------------------------------------------------------------

export default function RHFRatingInput({
  name,
  label,
  helperText,
  size = 'medium',
  required = false,
  icon = 'mdi:star',
  emptyIcon,
  precision = 1,
  max = 5,
  readOnly = false,
  disabled = false,
  sx,
  ...other
}) {
  const { control } = useFormContext();
  const theme = useTheme();
  // Default empty icon if not provided
  const defaultEmptyIcon = (
    <Iconify
      icon={icon}
      color="grey.600"
      width={size === 'small' ? 20 : size === 'large' ? 28 : 24}
      height={size === 'small' ? 20 : size === 'large' ? 28 : 24}
      style={{ opacity: 0.55 }}
      fontSize="inherit"
    />
  );

  // Default filled icon
  const defaultIcon = (
    <Iconify
      icon={icon}
      width={size === 'small' ? 20 : size === 'large' ? 28 : 24}
      height={size === 'small' ? 20 : size === 'large' ? 28 : 24}
      fontSize="inherit"
    />
  );

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        '& .MuiFormLabel-root': {
          ...LabelStyles,
        },
        '& .MuiRating-root': {
            marginTop: theme.spacing(3.5),
        },
        ...sx,
      }}
    >
      <Controller
        name={name}
        control={control}
        rules={{ required: required ? 'This field is required' : false }}
        render={({ field, fieldState: { error } }) => (
          <FormControl fullWidth error={!!error} variant="standard">
            {label && (
              <InputLabel shrink htmlFor={name} sx={{ fontWeight: 500, marginLeft: 'auto' }}>
                {label}
              </InputLabel>
            )}
            <Rating
             
              {...field}
              id={name}
              name={name}
              size={size}
              precision={precision}
              max={max}
              readOnly={readOnly}
              disabled={disabled}
              value={field.value ?? null}
              onChange={(event, newValue) => {
                field.onChange(newValue);
              }}
              icon={defaultIcon}
              emptyIcon={emptyIcon || defaultEmptyIcon}
              {...other}
            />
            {(error?.message || helperText) && (
              <FormHelperText
                sx={{
                  // position: 'absolute',
                  // bottom: -20,
                }}
              >
                {error ? error.message : helperText}
              </FormHelperText>
            )}
          </FormControl>
        )}
      />
    </Box>
  );
}

RHFRatingInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  helperText: PropTypes.string,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  required: PropTypes.bool,
  icon: PropTypes.string,
  emptyIcon: PropTypes.node,
  precision: PropTypes.number,
  max: PropTypes.number,
  readOnly: PropTypes.bool,
  disabled: PropTypes.bool,
  sx: PropTypes.object,
};

