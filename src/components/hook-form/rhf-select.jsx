import PropTypes from 'prop-types';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import ListSubheader from '@mui/material/ListSubheader';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { LabelStyles, MainSelect } from './styles';
import { useTranslation } from 'react-i18next';
import { usePermission } from 'src/hooks/use-permission';

// ----------------------------------------------------------------------

export const CROSS_FEATURE_MAP = {
  branch: 'branches',
  branchId: 'branches',
  branch_id: 'branches',
  branches: 'branches',
  branchIds: 'branches',
  branch_ids: 'branches',

  doctor: 'doctors',
  doctorId: 'doctors',
  doctor_id: 'doctors',
  doctors: 'doctors',
  doctorIds: 'doctors',
  doctor_ids: 'doctors',

  patient: 'patients',
  patientId: 'patients',
  patient_id: 'patients',
  patients: 'patients',
  patientIds: 'patients',
  patient_ids: 'patients',

  clinic: 'clinics',
  clinicId: 'clinics',
  clinic_id: 'clinics',
  clinics: 'clinics',
  clinicIds: 'clinics',
  clinic_ids: 'clinics',

  service: 'services',
  serviceId: 'services',
  service_id: 'services',
  services: 'services',
  serviceIds: 'services',
  service_ids: 'services',

  appointment: 'appointments',
  appointmentId: 'appointments',
  appointment_id: 'appointments',
  appointments: 'appointments',
  appointmentIds: 'appointments',
  appointment_ids: 'appointments',

  prescription: 'prescriptions',
  prescriptionId: 'prescriptions',
  prescription_id: 'prescriptions',
  prescriptions: 'prescriptions',

  medicalRecord: 'medicalRecords',
  medicalRecordId: 'medicalRecords',
  medical_record_id: 'medicalRecords',
  medicalRecords: 'medicalRecords',
  'medical-record': 'medicalRecords',
  'medical-records': 'medicalRecords',

  reminder: 'reminders',
  reminderId: 'reminders',
  reminder_id: 'reminders',
  reminders: 'reminders',

  invoice: 'invoices',
  invoiceId: 'invoices',
  invoice_id: 'invoices',
  invoices: 'invoices',

  payment: 'payments',
  paymentId: 'payments',
  payment_id: 'payments',
  payments: 'payments',

  expense: 'expenses',
  expenseId: 'expenses',
  expense_id: 'expenses',
  expenses: 'expenses',

  user: 'users',
  userId: 'users',
  user_id: 'users',
  users: 'users',
};

// ----------------------------------------------------------------------

export function RHFSelect({
  name,
  label,
  options,
  helperText,
  placeholder,
  checkbox = false,
  chip = false,

  searchFromApi = false,
  searchTerm: externalSearchTerm, // passed from parent when API search
  onSearchChange, // callback to update parent’s search term

  infiniteScroll = false,
  onLoadMore,
  hasMore = false,

  size = 'medium',
  required = false,
  noSearch,
  defaultValue,
  targetFeature,
  feature,
  requiredPermission,
  ...other
}) {
  const { control } = useFormContext();
  const [localSearchTerm, setLocalSearchTerm] = useState('');
  const searchInputRef = useRef();

  const {t} = useTranslation()

  const resolvedFeature = targetFeature || feature || CROSS_FEATURE_MAP[name];
  const { haveAccess, isSuperAdmin } = usePermission(resolvedFeature || 'users');

  const hasPermission = useMemo(() => {
    if (!resolvedFeature) return true;
    if (isSuperAdmin) return true;
    const req = requiredPermission || (resolvedFeature === 'clinics' ? ['view', 'viewSettings'] : 'view');
    return haveAccess(req);
  }, [resolvedFeature, isSuperAdmin, requiredPermission, haveAccess]);

  const isDisabled = Boolean(other.disabled || !hasPermission);

  // Keep focus on search
  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [externalSearchTerm, localSearchTerm]);

  const effectiveSearchTerm = searchFromApi ? externalSearchTerm : localSearchTerm;

  const filteredOptions = useMemo(() => {
    if (searchFromApi) return options; // Parent controls results
    if (!localSearchTerm) return options;
    return options.filter((option) =>
      option.label.toLowerCase().includes(localSearchTerm.toLowerCase())
    );
  }, [options, localSearchTerm, searchFromApi]);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    if (searchFromApi && onSearchChange) {
      onSearchChange(val);
    } else {
      setLocalSearchTerm(val);
    }
  };

  const handleMenuScroll = (event) => {
    const bottomReached =
      event.target.scrollHeight - event.target.scrollTop <= event.target.clientHeight + 30;

    if (infiniteScroll && hasMore && bottomReached) {
      if (typeof onLoadMore === 'function') {
        onLoadMore();
      }
    }
  };

  const renderValue = (selectedValue) => {
    console.log('selectedValue', typeof selectedValue);
    // in case selectedValue is 0 or false, it will be treated as falsy
    // Check for null, undefined, or empty string, but allow 0 and false
 
    if ((selectedValue === null || selectedValue === undefined || selectedValue === '') && placeholder) {
      return <Box sx={{ color: 'text.disabled' }}>{placeholder}</Box>;
    }

    const selectedItem = options.find((opt) => opt.value === selectedValue);
    if (!selectedItem) return null;

    if (chip) {
      return <Chip label={selectedItem.label} size="small" />;
    }

    return selectedItem.label;
  };

  return (
    <Box
      sx={{
        width: '100%',
        '& .MuiFormLabel-root': {
          ...LabelStyles,
        },
        '& .MuiFormHelperText-root':{
          marginLeft: '0 !important',
        },
      }}
    >
      <Controller
        name={name}
        control={control}
        rules={{ required: required ? 'This field is required' : false }}
        render={({ field, fieldState: { error } }) => (
          <FormControl fullWidth error={!!error} size={size} disabled={isDisabled}>
            {label && (
              <InputLabel shrink htmlFor={name} sx={{ fontWeight: 500 }}>
                {label}
              </InputLabel>
            )}
            <MainSelect
              {...field}
              disabled={isDisabled}
              displayEmpty={!!placeholder}
              id={`single-${name}`}
              value={field.value === true || field.value === false ? field.value : field.value ?? ''} // allow undefined
              renderValue={renderValue}
              defaultValue={defaultValue}
              MenuProps={{
                PaperProps: {
                  style: { maxHeight: 300 },
                  onScroll: handleMenuScroll,
                },
                MenuListProps: {
                  disableAutoFocusItem: true,
                },
              }}
              {...other}
            >
              {!noSearch && <ListSubheader disableSticky>
                <TextField
                  inputRef={searchInputRef}
                  placeholder={t('common.search_placeholder')}
                  type="search"
                  size="small"
                  fullWidth
                  value={effectiveSearchTerm || ''}
                  onChange={handleSearchChange}
                  // autoFocus
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!open) setOpen(true);
                  }}
                  onKeyDown={(e) => {
                    e.stopPropagation();
                    if (['Backspace', 'ArrowUp', 'ArrowDown', 'Enter'].includes(e.key)) {
                      e.stopPropagation();
                    }
                  }}
                />
              </ListSubheader>}

              {filteredOptions?.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {checkbox && (
                    <Checkbox
                      size="small"
                      disableRipple
                      checked={field.value === option.value}
                    />
                  )}
                  {option.label}
                </MenuItem>
              ))}

              {filteredOptions?.length === 0 && (
                <Typography align="center" variant="body2" my={2}>
                  No Data Found
                </Typography>
              )}
            </MainSelect>

            {(error?.message || helperText) && (
              <FormHelperText>{error ? error.message : helperText}</FormHelperText>
            )}
          </FormControl>
        )}
      />
    </Box>
  );
}

RHFSelect.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  options: PropTypes.array.isRequired,
  helperText: PropTypes.node,
  placeholder: PropTypes.string,
  checkbox: PropTypes.bool,
  chip: PropTypes.bool,
  searchFromApi: PropTypes.bool,
  searchTerm: PropTypes.string,
  onSearchChange: PropTypes.func,
  infiniteScroll: PropTypes.bool,
  onLoadMore: PropTypes.func,
  hasMore: PropTypes.bool,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  required: PropTypes.bool,
  targetFeature: PropTypes.string,
  feature: PropTypes.string,
  requiredPermission: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
};




// ------------------------------ MULTI SELECT --------------------------------------------------

export function RHFMultiSelect({
  name,
  chip,
  label,
  options,
  checkbox,
  placeholder,
  helperText,
  searchFromApi = false,
  searchTerm: externalSearchTerm,
  onSearchChange,
  infiniteScroll = false,
  onLoadMore,
  hasMore = false,
  targetFeature,
  feature,
  requiredPermission,
  ...other
}) {
  const { control } = useFormContext();
  const [localSearchTerm, setLocalSearchTerm] = useState('');
  const searchInputRef = useRef();
  const [menuOpen, setMenuOpen] = useState(false);

  const { t } = useTranslation();

  const resolvedFeature = targetFeature || feature || CROSS_FEATURE_MAP[name];
  const { haveAccess, isSuperAdmin } = usePermission(resolvedFeature || 'users');

  const hasPermission = useMemo(() => {
    if (!resolvedFeature) return true;
    if (isSuperAdmin) return true;
    const req = requiredPermission || (resolvedFeature === 'clinics' ? ['view', 'viewSettings'] : 'view');
    return haveAccess(req);
  }, [resolvedFeature, isSuperAdmin, requiredPermission, haveAccess]);

  const isDisabled = Boolean(other.disabled || !hasPermission);

  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [externalSearchTerm, localSearchTerm]);

  const effectiveSearchTerm = searchFromApi ? externalSearchTerm : localSearchTerm;

  const filteredOptions = useMemo(() => {
    if (searchFromApi) return options;
    if (!localSearchTerm) return options;
    return options.filter(option =>
      option.label.toLowerCase().includes(localSearchTerm.toLowerCase())
    );
  }, [options, localSearchTerm, searchFromApi]);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    if (searchFromApi && onSearchChange) {
      onSearchChange(val);
    } else {
      setLocalSearchTerm(val);
    }
  };

  const handleMenuScroll = (event) => {
    const bottomReached =
      event.target.scrollHeight - event.target.scrollTop <= event.target.clientHeight + 30;

    if (infiniteScroll && hasMore && bottomReached) {
      if (typeof onLoadMore === 'function') {
        onLoadMore();
      }
    }
  };

  return (
    <Box
      sx={{
        width: '100%',
        '& .MuiFormLabel-root': {
          ...LabelStyles,
        },
      }}
    >
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => {
          // ✅ Define handleDelete HERE to access `field`
          const handleDelete = (item) => {
            const newSelected = field.value.filter(val => val !== item.value);
            field.onChange(newSelected);
          };

          const renderValues = (selectedIds) => {
            const selectedItems = options.filter((item) => selectedIds.includes(item.value));

            if (!selectedItems.length && placeholder) {
              return <Box sx={{ color: 'text.disabled' }}>{placeholder}</Box>;
            }

            if (chip) {
              return (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}
                  onClick={(e) => {
                    e.stopPropagation(); //
                  }}
                >
                  {selectedItems.map((item) => (
                    <Chip
                      key={item.value}
                      size="small"
                      label={item.label}
                      disableRipple
                      onDelete={(e) => {
                        // e.stopPropagation(); // 
                        handleDelete(item);
                      }}
                      color="grey"
                    />
                  ))}
                </Box>
              );
            }

            return selectedItems.map((item) => item.label).join(', ');
          };

          return (
            <FormControl error={!!error} fullWidth disabled={isDisabled} {...other}>
              {label && <InputLabel shrink id={name} htmlFor={name} sx={{ fontWeight: 500 }}>
                {label}
              </InputLabel>}
              <MainSelect
                {...field}
                disabled={isDisabled}
                multiple
                displayEmpty={!!placeholder}
                id={`multiple-${name}`}
                labelId={name}
                value={field.value || []}
                label={label}
                renderValue={renderValues}
                MenuProps={{
                  PaperProps: {
                    style: { maxHeight: 300 },
                    onScroll: handleMenuScroll,
                    MenuListProps: {
                      disableAutoFocusItem: true,
                    },
                  },
                }}

                open={menuOpen}

                onOpen={() => {
                  setMenuOpen(true);
                }}
                onClose={() => {
                  setMenuOpen(false);
                }}

                onMouseDown={(e) => {
                  if (e.target.closest('.MuiChip-deleteIcon')) {
                    e.preventDefault();
                    e.stopPropagation();
                    setMenuOpen(false);
                    return false;
                  }

                  if (e.target.closest('.MuiChip-root')) {
                    e.stopPropagation();
                  }
                }}

              >
                <ListSubheader disableSticky>
                  <TextField
                    inputRef={searchInputRef}
                    placeholder={t('common.search_placeholder')}
                    type="search"
                    size="small"
                    fullWidth
                    value={effectiveSearchTerm || ''}
                    onChange={handleSearchChange}
                    autoFocus
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => {
                      e.stopPropagation();
                      if (['Backspace', 'ArrowUp', 'ArrowDown', 'Enter'].includes(e.key)) {
                        e.stopPropagation();
                      }
                    }}
                  />
                </ListSubheader>

                {filteredOptions.map((option) => {
                  const selected = (field.value || []).includes(option.value);
                  return (
                    <MenuItem key={option.value} value={option.value}>
                      {checkbox && (
                        <Checkbox size="small" disableRipple checked={selected} />
                      )}
                      {option.label}
                    </MenuItem>
                  );
                })}

                {externalSearchTerm && filteredOptions?.length === 0 && (
                  <Typography align="center" variant="h5" my={2}>
                    No Data Found
                  </Typography>
                )}
              </MainSelect>

              {(!!error || helperText) && (
                <FormHelperText error={!!error}>
                  {error ? error?.message : helperText}
                </FormHelperText>
              )}
            </FormControl>
          );
        }}
      />
    </Box>
  );
}



RHFMultiSelect.propTypes = {
  checkbox: PropTypes.bool,
  chip: PropTypes.bool,
  helperText: PropTypes.node,
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  options: PropTypes.array.isRequired,
  placeholder: PropTypes.string,
  targetFeature: PropTypes.string,
  feature: PropTypes.string,
  requiredPermission: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
};
