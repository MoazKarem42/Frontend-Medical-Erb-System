// RHFAutocomplete.jsx
import { Typography } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import PropTypes from 'prop-types';
import { useMemo, useRef, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { usePermission } from 'src/hooks/use-permission';
import { LabelStyles } from './styles';
import { CROSS_FEATURE_MAP } from './rhf-select';

export default function RHFAutocomplete({
  name,
  label,
  options,
  placeholder,
  freeSolo = false, //  allow user to type new values
  multiple = false,
  chip = false,
  searchFromApi = false,
  searchTerm: externalSearchTerm,
  onSearchChange,
  infiniteScroll = false,
  onLoadMore,
  hasMore = false,
  size = 'medium',
  required = false,
  filterOptions,
  targetFeature,
  feature,
  requiredPermission,
  ...other
}) {
  const { control } = useFormContext();
  const [localSearchTerm, setLocalSearchTerm] = useState('');
  const autocompleteRef = useRef();

  const resolvedFeature = targetFeature || feature || CROSS_FEATURE_MAP[name];
  const { haveAccess, isSuperAdmin } = usePermission(resolvedFeature || 'users');

  const hasPermission = useMemo(() => {
    if (!resolvedFeature) return true;
    if (isSuperAdmin) return true;
    const req = requiredPermission || (resolvedFeature === 'clinics' ? ['view', 'viewSettings'] : 'view');
    return haveAccess(req);
  }, [resolvedFeature, isSuperAdmin, requiredPermission, haveAccess]);

  const isDisabled = Boolean(other.disabled || !hasPermission);

  const effectiveSearchTerm = searchFromApi ? externalSearchTerm : localSearchTerm;


  const filteredOptions = useMemo(() => {
    if (searchFromApi) return options;
    if (!localSearchTerm) return options;
    return options.filter((option) =>
      option.label.toLowerCase().includes(localSearchTerm.toLowerCase())
    );
  }, [options, localSearchTerm, searchFromApi]);


  const handleScroll = (event) => {
    const bottomReached =
      event.target.scrollHeight - event.target.scrollTop <= event.target.clientHeight + 30;

    if (infiniteScroll && hasMore && bottomReached) {
      onLoadMore?.();
    }
  };

  const renderTags = (value, getTagProps) => {
    if (!chip) return;
    return value.map((option, index) => (
      <Chip
        {...getTagProps({ index })}
        key={option.value || option}
        label={typeof option === 'string' ? option : option.label}
        size="small"
      />
    ));
  };

  return (
    <Controller
      name={name}
      control={control}
      rules={{ required: required ? 'This field is required' : false }}
      render={({ field, fieldState: { error } }) => {
        const value = field.value || (multiple ? [] : '');
  
        // ✅ Define handleInputChange HERE so it has access to `field`
        const handleInputChange = (event, newInputValue, reason) => {
          // Update search/filter term
          if (searchFromApi && onSearchChange) {
            onSearchChange(newInputValue);
          } else {
            setLocalSearchTerm(newInputValue);
          }
  
          // 💥 Immediately update form value while typing (freeSolo single)
          if (freeSolo && !multiple && reason === 'input') {
            field.onChange(newInputValue);
          }
        };
  
        return (
          <Autocomplete
            {...field}
            disabled={isDisabled}
            freeSolo={freeSolo}
            multiple={multiple}
            options={filteredOptions}
            filterOptions={
              filterOptions ??
              (searchFromApi ? (opts) => opts : undefined)
            }
            getOptionLabel={(option) => {
              if (typeof option === 'string') return option;
              return option.label || '';
            }}
            isOptionEqualToValue={(option, value) => {
              if (typeof value === 'string') return false;
              return option.value === value.value;
            }}
            value={value}
            onChange={(event, newValue) => {
              field.onChange(newValue);
            }}
            onInputChange={handleInputChange} 
            renderInput={(params) => (
              <TextField
                {...params}
                disabled={isDisabled}
                label={label}
                placeholder={placeholder}
                error={!!error}
                helperText={error?.message}
                size={size}
                inputProps={{
                  ...params.inputProps,
                  onScroll: handleScroll,
                }}
                sx={(theme)=>({
                  '& .MuiOutlinedInput-root': {
                    // transform: 'translateY(14px)',
                    marginTop: theme.spacing(3.5),
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: error
                      ? 'error.main'
                      : 'system.greyLight', 
                    padding: 0,
                    '& fieldset': {
                      border: 'none !important',
                    },
                    '&:hover': {
                      borderColor: error ? 'error.main' : 'system.greyLight',
                    },
                    '&.Mui-focused': {
                      borderColor: error ? 'error.main' : 'primary.main',
                      borderWidth: '1px',
                    },
                    '&.Mui-disabled': {
                      backgroundColor: `${theme.palette.grey[200]} !important`,
                      cursor: 'not-allowed',
                    },
                    '& .MuiInputBase-input': {
                      padding: size === 'small'
                        ? '5.5px 10px'
                        : size === 'large'
                        ? '10px 16px'
                        : '6.94px 10px',
                      fontSize: 14,
                      fontWeight: 500,
                      color: 'text.primary',
                    },
                  },
             
                  '& .MuiInputLabel-root': {
                    ...LabelStyles,
                    // top: '-15px', 
                    '&.Mui-focused': {
                      color: 'text.primary',
                    },
                    '&.Mui-error': {
                      color: 'error.main',
                    },
                  },
                  '& .MuiFormHelperText-root': {
                    marginLeft: 0,
                  },
                })}
              />
            )}
            renderTags={chip ? renderTags : undefined}
            noOptionsText={
              <Box sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="body2">No Data Found</Typography>
                {freeSolo && !multiple && (
                  <Typography variant="caption" color="text.secondary" mt={1}>
                    Or type to create new
                  </Typography>
                )}
              </Box>
            }
            ListboxProps={{
              onScroll: handleScroll,
            }}
            {...other}
          />
        );
      }}
    />
  );
}

RHFAutocomplete.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  options: PropTypes.array.isRequired,
  placeholder: PropTypes.string,
  freeSolo: PropTypes.bool,
  multiple: PropTypes.bool,
  chip: PropTypes.bool,
  searchFromApi: PropTypes.bool,
  searchTerm: PropTypes.string,
  onSearchChange: PropTypes.func,
  infiniteScroll: PropTypes.bool,
  onLoadMore: PropTypes.func,
  hasMore: PropTypes.bool,
  size: PropTypes.oneOf(['small', 'medium']),
  required: PropTypes.bool,
  targetFeature: PropTypes.string,
  feature: PropTypes.string,
  requiredPermission: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
};