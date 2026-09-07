// import PropTypes from 'prop-types';
// import { Controller, useFormContext } from 'react-hook-form';

// import { Box, FormControl, InputLabel, TextField } from '@mui/material';
// import { grey } from '@mui/material/colors';
// import InputBase from '@mui/material/InputBase';
// import { styled } from '@mui/material/styles';
// // ----------------------------------------------------------------------


// const MainInput = styled(InputBase)(({ theme }) => ({
//   'label + &': {
//     marginTop: theme.spacing(3),
//     color: grey[600],
//     //

//   },
//   '& .MuiInputBase-input': {
//     borderRadius: '6px',
//     position: 'relative',
//     border: '1px solid currentColor',
//     color: grey[500],
//     fontSize: 16,
//     fontWeight: 500,
//     padding: '10px 12px',
//     transition: theme.transitions.create([
//       'border-color',
//       'background-color',
//       'box-shadow',
//     ]),
//     // Use the system font instead of the default Roboto font.

//     '&:focus': {
//       // boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
//       borderColor: theme.palette.primary.main,
//     },
//     ...theme.applyStyles('dark', {
//       backgroundColor: '#1A2027',
//       borderColor: '#2D3843',
//     }),
//   },
// }));

// export default function RHFTextField({ name, helperText, type, rtl, size, ...other }) {
//   const { control } = useFormContext();



//   return (
//     <>
// {/* New */}
//       <FormControl variant="standard">
//         <InputLabel shrink htmlFor="bootstrap-input" sx={{ fontWeight: '500 !important' }}
//           placeholder="Bootstrap"
//          >
//           Bootstrap
//         </InputLabel>
//         <MainInput defaultValue="react-bootstrap" id="bootstrap-input" size={size} />
//       </FormControl>


// {/* Old */}
//       <Box dir={rtl ? "rtl" : "ltr"} sx={{ width: "100%" }}>
//         <Controller
//           name={name}
//           control={control}
//           render={({ field, fieldState: { error } }) => (
//             <TextField
//               {...field}
//               fullWidth
//               type={type}
//               value={type === 'number' && field.value === 0 ? 0 : field.value}
//               onChange={(event) => {
//                 if (type === 'number') {
//                   field.onChange(Number(event.target.value));
//                 } else {
//                   field.onChange(event.target.value);
//                 }
//               }}
//               error={!!error}
//               helperText={error ? error?.message : helperText}
//               {...other}
//             />
//           )}
//         />
//       </Box>
//     </>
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

import {
  Box,
  FormControl,
  FormHelperText,
  InputLabel
} from '@mui/material';
import { LabelStyles, MainInput } from './styles';

// ----------------------------------------------------------------------



// ----------------------------------------------------------------------

export default function RHFTextField({
  name,
  label,
  helperText,
  placeholder,
  type = 'text',
  rtl,
  size = 'medium',
  required = false,
  InputProps = {},
  ...other
}) {
  const { control } = useFormContext();

  console.log('typeeee', type)
  return (
    <Box dir={rtl ? 'rtl' : 'ltr'} sx={{ position:'relative', width: '100%', '& .MuiFormLabel-root': {
      ...LabelStyles
    }  }}>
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
            <MainInput
              {...field}
              id={name}
              name={name}
              type={type}
              size={size}
              placeholder={placeholder}
              value={type === 'number' && field.value === 0 ? 0 : field.value || ''}
              onChange={(event) => {
                const val = type === 'number' ? Number(event.target.value) : event.target.value;

                field.onChange(val);
              }}

              endAdornment={InputProps?.endAdornment}
              {...other}
            />
            {(error?.message || helperText) && <FormHelperText sx={{
              // position: 'absolute',
              // bottom: -20,
          
            }}>
              {error ? error.message : helperText}
            </FormHelperText>}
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
