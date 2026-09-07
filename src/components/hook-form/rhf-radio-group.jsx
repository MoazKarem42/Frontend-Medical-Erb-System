import PropTypes from 'prop-types';
import { Controller, useFormContext } from 'react-hook-form';

import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

export default function RHFRadioGroup({
  row,
  name,
  label,
  options,
  spacing,
  helperText,
  api,
  value,
  fullWidth,
  disabled,
  ...other
}) {
  const { control } = useFormContext();

  const labelledby = label ? `${name}-${label}` : '';

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <FormControl
          component="fieldset"
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          {label && (
            <FormLabel
              component="legend"
              id={labelledby}
              sx={{
                fontWeight: '500',
                color: 'text.primary',
                mb: { xs: 0.45, md: 0.5 },
              }}
            >
              {label}
            </FormLabel>
          )}

          <Box
            display="flex"
            alignItems={row ? 'center' : 'start'}
            width="100%"
            flexDirection={fullWidth && 'column'}
            component={RadioGroup}
            defaultChecked={value}
            defaultValue={value}
            value={value}
            gap={row && { xs: 1, md: 2, lg: 2.5 }}
            {...field}
            aria-labelledby={labelledby}
            row={row}
            {...other}
          >
            {options.map((option) => (
              <Stack
                width={fullWidth && '100%'}
                justifyContent="center"
                key={option.value}
                sx={{
                  // border: `1px solid ${api ? "transparent" : "rgba(145, 158, 171, 0.2)"} `,
                  borderRadius: '14px',
                  // paddingInlineStart: 1.25,
                  height: '30px',
                  ...(field.value === option.value && {
                    borderColor: api ? '#67EA7D' : 'primary.main',
                  }),
                  backgroundColor: api ? 'rgba(239, 240, 246, 0.37)' : 'auto',
                }}
              >
                <FormControlLabel
                  value={option.value}
                  control={<Radio sx={{ color: 'system.greyLight' }} />}
                  label={option.label}
                  labelPlacement="end"
                  disabled={disabled}
                  sx={{
                    '&.MuiFormControlLabel-root': {
                      flexDirection: !row && 'row',
                    },
                    '.MuiFormControlLabel-label': {
                      fontWeight: 400,
                      color: 'text.secondary',
                      '&.Mui-disabled': {
                        color:
                          option.value === value
                            ? 'primary.main'
                            : disabled && '#8E8E92 !important',
                      },
                    },
                    '&:not(:last-of-type)': {
                      mb: spacing || 0,
                    },
                    ...(row && {
                      mr: 0,
                      '&:not(:last-of-type)': {
                        mr: spacing || 2,
                      },
                    }),
                    display: !fullWidth && 'flex',
                    justifyContent: !fullWidth && 'space-between',
                    ml: 0,
                  }}
                />
                {option.rules &&
                  option.rules.map((rule, i) => (
                    <Stack direction="row" spacing={1} alignItems="center" mb="5px" key={i}>
                      <Box
                        component="img"
                        alt="switch"
                        src="/assets/images/right.png"
                        sx={{
                          width: '13px',
                          height: '13px',
                          objectFit: 'contain',
                        }}
                      />
                      <Typography
                        variant="body2"
                        sx={{
                          fontSize: '12px',
                          color: '#737791',
                          textTransform: 'capitalize',
                        }}
                      >
                        {rule}
                      </Typography>
                    </Stack>
                  ))}
              </Stack>
            ))}
          </Box>

          {(!!error || helperText) && (
            <FormHelperText error={!!error} sx={{ mx: 0, fontWeight: 600, mt: 1 }}>
              {error ? error?.message : helperText}
            </FormHelperText>
          )}
        </FormControl>
      )}
    />
  );
}

RHFRadioGroup.propTypes = {
  helperText: PropTypes.string,
  label: PropTypes.string,
  name: PropTypes.string,
  options: PropTypes.array,
  row: PropTypes.bool,
  api: PropTypes.bool,
  spacing: PropTypes.number,
  fullWidth: PropTypes.bool,
  disabled: PropTypes.bool,
  value: PropTypes.string,
};
