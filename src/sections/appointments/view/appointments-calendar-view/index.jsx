// Third-party
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';

// MUI
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Components
import Iconify from '@/components/iconify';
import LoaderOverlay from '@/components/shared/LoaderOverlay';
import FormProvider from '@/components/hook-form';
import RHFDate from '@/components/hook-form/rfh-input-date';
import { mainDateInputStyles } from '@/components/hook-form/styles';

// Hooks
import { useAppointmentsCalendarView } from '../../hooks/use-appointments-calendar-view';

// Local
import AppointmentDetailsCard from './appointment-details-card';
import {
  appointmentCalenderStyles,
  appointmentCalendarCloseIconSx,
  appointmentCalendarDateRangeLabelSx,
  appointmentCalendarDateRangePaperSx,
  appointmentCalendarDateRangePickerSx,
  appointmentCalendarLayoutSx,
  appointmentCalendarSidePanelSx,
  appointmentCalendarWrapperSx,
} from './styles';
import { useTranslate } from '@/locales';

const AppointmentsCalendarView = ({
  filters,
  onEditClicked,
  onViewDetailsClicked,
  onCancelClicked,
}) => {
  const {
    theme,
    calendarRef,
    methods,
    events,
    selectedDate,
    dateRange,
    defaultStart,
    isAppointmentsListForDateLoading,
    appointmentsListForDate,
    canSelectRange,
    handleDatesSet,
    handleDateRangeChange,
    handleDateClick,
    handleCloseSidePanel,
  } = useAppointmentsCalendarView({ filters });

  const { t } = useTranslate();

  return (
    <Box sx={appointmentCalenderStyles(theme)}>
      {canSelectRange && (
        <Paper sx={appointmentCalendarDateRangePaperSx}>
          <Stack direction="row" alignItems="center" spacing={1} justifyContent="center">
            <Typography variant="body1" sx={appointmentCalendarDateRangeLabelSx}>
              {t('appointments.date_range_picker')}
            </Typography>
            <FormProvider methods={methods}>
              <Box sx={() => mainDateInputStyles(theme, {})}>
                <RHFDate
                  name="dateRange"
                  selectsRange
                  startDate={dateRange[0]}
                  endDate={dateRange[1]}
                  onChange={handleDateRangeChange}
                  dateFormat="dd/MM/yyyy"
                  placeholderText="Click to select date range"
                  isClearable
                  showMonthDropdown
                  showYearDropdown
                  dropdownMode="select"
                  isAppointmentCalender
                  sx={appointmentCalendarDateRangePickerSx}
                />
              </Box>
            </FormProvider>
          </Stack>
        </Paper>
      )}

      <Box sx={appointmentCalendarLayoutSx}>
        <Box sx={appointmentCalendarWrapperSx}>
          <FullCalendar
            ref={calendarRef}
            plugins={[dayGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            initialDate={defaultStart}
            headerToolbar={{
              left: '',
              center: 'title',
              right: '',
            }}
            events={events}
            height="auto"
            datesSet={handleDatesSet}
            dateClick={handleDateClick}
          />
        </Box>

        {selectedDate && (
          <Box sx={appointmentCalendarSidePanelSx}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Iconify
                icon="mingcute:close-line"
                sx={appointmentCalendarCloseIconSx}
                onClick={handleCloseSidePanel}
              />
              <Typography variant="body2" fontWeight={500}>
                {selectedDate}
              </Typography>
            </Stack>
            {isAppointmentsListForDateLoading ? (
              <LoaderOverlay />
            ) : appointmentsListForDate?.results?.length > 0 ? (
              <Stack spacing={2}>
                {appointmentsListForDate?.results?.map((appointment) => (
                  <AppointmentDetailsCard
                    key={appointment?.id}
                    appointment={appointment}
                    onEditClicked={onEditClicked}
                    onViewDetailsClicked={onViewDetailsClicked}
                    onCancelClicked={onCancelClicked}
                  />
                ))}
              </Stack>
            ) : (
              <Typography>{t('appointments.no_details')}</Typography>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default AppointmentsCalendarView;
