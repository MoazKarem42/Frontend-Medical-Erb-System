// React
import { useCallback, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';

// Third-party
import {
  addDays,
  differenceInDays,
  endOfMonth,
  format,
  parseISO,
  startOfMonth,
  subDays,
} from 'date-fns';
import i18next from 'i18next';

// MUI
import { useTheme } from '@mui/material';

// Services
import {
  useGetAllAppointments,
  useGetAppointmentsCalendarView,
} from '@/services/appointments/queries';

// Hooks
import { usePermission } from '@/hooks/use-permission';

// Constants
import { permissions } from '@/constants/permissions';

const DATE_FORMAT = 'yyyy-MM-dd';

export function useAppointmentsCalendarView({ filters }) {
  const theme = useTheme();
  const calendarRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { haveAccess } = usePermission();
  const methods = useForm();

  const [events, setEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);

  const urlStart = searchParams.get('start');
  const urlEnd = searchParams.get('end');

  const defaultStart = urlStart ? parseISO(urlStart) : startOfMonth(new Date());
  const defaultEnd = urlEnd ? parseISO(urlEnd) : endOfMonth(new Date());

  const [dateRange, setDateRange] = useState([defaultStart, defaultEnd]);

  const currentRangeRef = useRef(null);
  const [queryParams, setQueryParams] = useState({
    start: format(defaultStart, DATE_FORMAT),
    end: format(defaultEnd, DATE_FORMAT),
  });

  const { isLoading, data: appointmentsData } = useGetAppointmentsCalendarView(
    i18next.language,
    !!queryParams,
    {
      key: 'appointments-calendar-view',
      start_date: queryParams?.start,
      end_date: queryParams?.end,
      ...(filters?.lead_id && { lead_id: filters.lead_id }),
      ...(filters?.assignee_id && { assignee_id: filters.assignee_id }),
      ...(filters?.branch_id && { branch_id: filters.branch_id }),
      ...(filters?.status && { status: filters.status }),
    }
  );

  const { isLoading: isAppointmentsListForDateLoading, data: appointmentsListForDate } =
    useGetAllAppointments(i18next.language, Boolean(selectedDate), {
      key: 'all-appointments',
      page: 1,
      page_size: 20,
      date: selectedDate,
      ...(filters?.lead_id && { lead_id: filters.lead_id }),
      ...(filters?.assignee_id && { assignee_id: filters.assignee_id }),
      ...(filters?.branch_id && { branch_id: filters.branch_id }),
      ...(filters?.status && { status: filters.status }),
    });

  useEffect(() => {
    if (!appointmentsData?.days_with_appointments) {
      setEvents([]);
      return;
    }

    const backgroundEvents = appointmentsData.days_with_appointments.map((date) => ({
      start: date,
      display: 'background',
      backgroundColor: theme.palette.background.paper,
      borderColor: theme.palette.error.main,
      border: '1px solid',
      classNames: ['appointment-day'],
      title: 'Scheduled',
    }));

    setEvents(backgroundEvents);
  }, [appointmentsData, theme]);

  const handleDatesSet = useCallback((dateInfo) => {
    const start = format(dateInfo.start, DATE_FORMAT);
    const actualEndDate = subDays(dateInfo.end, 1);
    const end = format(actualEndDate, DATE_FORMAT);

    if (
      !currentRangeRef.current ||
      currentRangeRef.current.start !== start ||
      currentRangeRef.current.end !== end
    ) {
      currentRangeRef.current = { start, end };
    }

    setSelectedDate(null);
  }, []);

  const handleDateRangeChange = ([start, end]) => {
    if (start) {
      if (end) {
        let actualEnd = end;
        const diffDays = differenceInDays(end, start);

        if (diffDays > 30) {
          actualEnd = addDays(start, 30);
        }

        setDateRange([start, actualEnd]);

        const formattedStart = format(start, DATE_FORMAT);
        const formattedEnd = format(actualEnd, DATE_FORMAT);

        setSearchParams({ start: formattedStart, end: formattedEnd });

        const calendarApi = calendarRef.current?.getApi();
        if (calendarApi) {
          calendarApi.gotoDate(start);
        }

        currentRangeRef.current = { start: formattedStart, end: formattedEnd };
        setQueryParams({ start: formattedStart, end: formattedEnd });
        setSelectedDate(null);
      } else {
        setDateRange([start, undefined]);
        setSearchParams({ start: format(start, DATE_FORMAT) });
      }
    } else {
      setDateRange([undefined, undefined]);
      setSearchParams({});
      setQueryParams(null);
    }
  };

  const handleDateClick = useCallback(
    (clickInfo) => {
      const clickedDate = clickInfo.dateStr;
      if (appointmentsData?.days_with_appointments?.includes(clickedDate)) {
        setSelectedDate(clickedDate);
      }
    },
    [appointmentsData]
  );

  const handleCloseSidePanel = () => {
    setSelectedDate(null);
  };

  const canSelectRange =
    haveAccess(permissions.appointments.viewOwn) ||
    haveAccess(permissions.appointments.viewOrg) ||
    haveAccess(permissions.appointments.viewGroup);

  return {
    theme,
    calendarRef,
    methods,
    events,
    selectedDate,
    dateRange,
    defaultStart,
    isLoading,
    isAppointmentsListForDateLoading,
    appointmentsListForDate,
    canSelectRange,
    handleDatesSet,
    handleDateRangeChange,
    handleDateClick,
    handleCloseSidePanel,
  };
}
