import PropTypes from 'prop-types';
import { Controller, useFormContext } from 'react-hook-form';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import ButtonBase from '@mui/material/ButtonBase';
import { dayStyle } from './styles';

const RHFWeekdayToggle = ({ name, options }) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const selectedDays = field.value || [];

        const toggleDay = (value) => {
          if (selectedDays.includes(value)) {
            field.onChange(selectedDays.filter((day) => day !== value));
          } else {
            field.onChange([...selectedDays, value]);
          }
        };

        return (
          <Box
            sx={{
              width: '100%',
              overflowX: 'auto',
              overflowY: 'hidden',
              WebkitOverflowScrolling: 'touch',

              // hide scrollbar - Firefox
              scrollbarWidth: 'none',

              // hide scrollbar - IE / Edge legacy
              msOverflowStyle: 'none',

              // hide scrollbar - Chrome / Safari / Edge
              '&::-webkit-scrollbar': {
                width: 0,
                height: 0,
                display: 'none',
                background: 'transparent',
              },
            }}
          >
            <Stack
              direction="row"
              spacing={1}
              sx={{
                flexWrap: 'nowrap',
                width: 'max-content',
                minWidth: '100%',
              }}
            >
              {options.map((option) => {
                const isActive = selectedDays.includes(option.value);

                return (
                  <ButtonBase
                    key={option.value}
                    type="button"
                    onClick={() => toggleDay(option.value)}
                    sx={dayStyle(isActive)}
                  >
                    {option.label}
                  </ButtonBase>
                );
              })}
            </Stack>
          </Box>
        );
      }}
    />
  );
};

RHFWeekdayToggle.propTypes = {
  name: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default RHFWeekdayToggle;