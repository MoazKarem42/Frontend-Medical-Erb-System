import { ErrorMessage } from '@hookform/error-message';
import { useTheme } from '@mui/material';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import PropTypes from 'prop-types';
import ReactDatePicker from 'react-datepicker';
import { Controller } from 'react-hook-form';
import { mainDateInputStyles, MainInput, LabelStyles } from './styles';
import Iconify from '../iconify';
dayjs.extend(utc);
export default function RHFDate(props) {
  const {
    label,
    placeholder,
    errors,
    name,
    startDate,
    endDate,
    minDate,
    maxDate,
    handleDateChange,
    labelStart,
    labelEnd,
    selectsRange,
    selected,
    disabled,
    control,
    showTimeSelect,
    minTime,
    maxTime,
    showTimeSelectOnly,
    dateFormat,
    size = 'medium',
    sx,
    showInCenter = false, 
    isAppointmentCalender = false,
    removeDisableTime = false,
    isAvailableTime = false,
    isAssignee = false,
    ...rest
  } = props;
  const theme = useTheme();
  return (
    <Box
      width="100%"
      sx={() =>
        mainDateInputStyles(
          theme,
          sx,
          showTimeSelectOnly,
          isAvailableTime,
          isAppointmentCalender,
          removeDisableTime
        )
      }
    >
      <Box
        width="100%"
        sx={() => mainDateInputStyles(theme, sx, showTimeSelectOnly, isAvailableTime, removeDisableTime)}
      >
        <FormControl fullWidth error={!!errors?.[name]} variant="standard">
          {label && (
            <InputLabel
              shrink
              htmlFor={name}
              sx={{
                ...LabelStyles,
                marginLeft: 'auto',
                mb: '20px',
              }}
            >
              {label}
            </InputLabel>
          )}
          <Box sx={{ position: 'relative' }}>
            {labelStart && (
              <Box
                sx={{
                  position: 'absolute',
                  top: '55%',
                  translateY: '-50%',
                  left: '10px',
                }}
              >
                {labelStart}
              </Box>
            )}
            <Controller
              control={control}
              name={name}
              render={({ field: { onChange, value } }) => (
                <ReactDatePicker
                  showTimeSelect={showTimeSelect}
                  dateFormat={dateFormat || (showTimeSelect ? 'yyyy-MM-dd HH:mm' : 'yyyy-MM-dd')}
                  maxDate={maxDate}
                  minDate={minDate}
                  selectsRange={selectsRange}
                  startDate={startDate}
                  endDate={endDate}
                  minTime={minTime}
                  maxTime={maxTime}
                  disabled={disabled}
                  onChange={(val) => {
                    onChange(val);
                    if (handleDateChange) {
                      handleDateChange(val);
                    }
                  }}
                  showTimeSelectOnly={showTimeSelectOnly}
                  {...(!isAssignee && {
                    inputMode: 'none',
                    onFocus: (e) => {
                      e.target.readOnly = true;
                    },
                    onKeyDown: (e) => {
                      e.preventDefault();
                    },
                  })}
                  selected={value && dayjs(value).isValid() ? dayjs(value).toDate() : selected}
                  disabledKeyboardNavigation
                  placeholderText={placeholder}
                  wrapperClassName="w-full"
                  popperPlacement="bottom-start"
                  popperProps={{ strategy: 'fixed' }}
                  customInput={
                    <MainInput
                      size={size}
                      placeholder={placeholder}
                      sx={{
                        mt: label ? 3 : 0,
                        width: '100%',
                        py: '2px',
                      }}
                    />
                  }
                  {...rest}
                />
              )}
            />

            <Box
              sx={{
                position: 'absolute',
                top: '55%',
                translateY: '-50%',
                right: '10px',
              }}
            >
              {!isAppointmentCalender && (
                <Iconify icon="mdi:calendar" width={16} height={16} color="grey.900" />
              )}
            </Box>
          </Box>
          <ErrorMessage
            errors={errors}
            name={name}
            render={({ message }) => (
              <FormHelperText error sx={{ fontWeight: '600' }}>
                {message}
              </FormHelperText>
            )}
          />
        </FormControl>
      </Box>
    </Box>
  );
}

RHFDate.propTypes = {
  label: PropTypes.string,
  placeholder: PropTypes.string,
  errors: PropTypes.object,
  name: PropTypes.string.isRequired,
  control: PropTypes.object.isRequired,
};