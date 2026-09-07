// import PropTypes from 'prop-types';
// import { Controller, useFormContext } from 'react-hook-form';

// import Box from '@mui/material/Box';
// import TextField from '@mui/material/TextField';

// // ----------------------------------------------------------------------

// export default function RHFTextField({ name, helperText, type, rtl,sx, ...other }) {
//   const { control } = useFormContext();

//   return (
//     <Box dir={rtl ? "rtl" : "ltr"} sx={{ width: "100%", ...sx }}>
//       <Controller
//         name={name}
//         control={control}
//         render={({ field, fieldState: { error } }) => (
//           <TextField
//             {...field}
//             fullWidth
//             type={type}
//             value={type === 'number' && field.value === 0 ? 0 : field.value}
//             onChange={(event) => {
//               if (type === 'number') {
//                 field.onChange(Number(event.target.value));
//               } else {
//                 field.onChange(event.target.value);
//               }
//             }}
//             error={!!error}
//             helperText={error ? error?.message : helperText}
//             {...other}
//           />
//         )}
//       />
//     </Box>
//   );
// }

// RHFTextField.propTypes = {
//   helperText: PropTypes.object,
//   name: PropTypes.string,
//   type: PropTypes.string,
//   rtl: PropTypes.bool,
// };

import PropTypes from 'prop-types';
import { Controller, useFormContext } from 'react-hook-form';

import { Box, FormControl, FormHelperText, InputLabel, useTheme } from '@mui/material';
import { LabelStyles, MainInput } from './styles';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function RHFTextField({
  name,
  label,
  helperText,
  placeholder,
  type = 'text',
  size = 'medium',
  required = false,
  wrapLabel = false,
  InputProps = {},
  ...other
}) {
  const { control } = useFormContext();
  const theme = useTheme()

  const rtl = theme.direction === 'rtl';
   
  return (
    <Box
      dir={rtl ? 'rtl' : 'ltr'}
      sx={{
        position: 'relative',
        width: '100%',
        '& .MuiFormLabel-root': {
          ...LabelStyles,
        },
      }}
    >
      <Controller
        name={name}
        control={control}
        rules={{ required: required ? 'This field is required' : false }}
        render={({ field, fieldState: { error } }) => (
          <FormControl fullWidth error={!!error} variant="standard">
            {label && (
              <InputLabel
                shrink
                htmlFor={name}
                sx={{
                  fontWeight: 500,
                  marginLeft: !wrapLabel ? 'auto' : null,
                  ...(wrapLabel && {
                    whiteSpace: 'normal !important',
                    wordBreak: 'break-all',
                    maxWidth: '100%',
                    position: 'static',
                    transform: 'none',
                    left: 0,
                    mb: 1,
                  }),
                }}
              >
                {label}
              </InputLabel>
            )}
            <MainInput
              {...field}
              id={name}
              name={name}
              type={type}
              size={size}
              placeholder={placeholder}
              spellCheck={true}
              value={type === 'number' && field.value === 0 ? 0 : field.value || ''}
              onChange={(event) => {
                const val = type === 'number' ? Number(event.target.value) : event.target.value;

                field.onChange(val);
              }}
              endAdornment={InputProps?.endAdornment}
              {...other}
              wrapLabel={wrapLabel}
            />
            {(error?.message || helperText) && (
              <FormHelperText
                sx={
                  {
                    // position: 'absolute',
                    // bottom: -20,
                  }
                }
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

RHFTextField.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  helperText: PropTypes.string,
  placeholder: PropTypes.string,
  type: PropTypes.string,
  rtl: PropTypes.bool,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  required: PropTypes.bool,
};
