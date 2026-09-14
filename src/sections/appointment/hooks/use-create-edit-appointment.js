import dayjs from 'dayjs';
import * as Yup from 'yup';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useMemo, useState, useEffect, useCallback } from 'react';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import { useGetAllDoctors } from 'src/services/doctor/queries';
import { useGetAllBranches } from 'src/services/branch/queries';
import { useGetAllPatients } from 'src/services/patient/queries';
import AppointmentApiEndpoints from 'src/services/appointment/api';

const DAY_NAMES = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

const parseTimeStringToDate = (timeStr) => {
  if (!timeStr) return null;
  if (timeStr instanceof Date) return timeStr;
  if (dayjs(timeStr).isValid() && String(timeStr).includes('T')) {
    return dayjs(timeStr).toDate();
  }
  const match = String(timeStr).match(/^(\d{1,2}):(\d{2})/);
  if (match) {
    const [, hours, minutes] = match;
    const d = new Date();
    d.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);
    return d;
  }
  return dayjs(timeStr).isValid() ? dayjs(timeStr).toDate() : null;
};

const formatTime = (time) => {
  if (!time) return '';
  if (time instanceof Date || dayjs.isDayjs(time)) {
    return dayjs(time).format('HH:mm');
  }
  if (typeof time === 'string') {
    const match = time.match(/^(\d{1,2}):(\d{2})/);
    if (match) {
      const [, hours, minutes] = match;
      return `${hours.padStart(2, '0')}:${minutes}`;
    }
    if (dayjs(time).isValid()) return dayjs(time).format('HH:mm');
    return time;
  }
  return '';
};

const formatDateToISO = (date) => {
  if (!date) return '';
  if (dayjs(date).isValid()) {
    return dayjs(date).format('YYYY-MM-DD');
  }
  return '';
};

export default function useAppointmentCreateEditPopup({ handleClose, open, data }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const { data: branchesResponse } = useGetAllBranches(i18next.language, Boolean(open), {
    limit: 100,
  });

  const { data: doctorsResponse } = useGetAllDoctors(i18next.language, Boolean(open), {
    limit: 100,
  });

  const { data: patientsResponse } = useGetAllPatients(i18next.language, Boolean(open), {
    limit: 100,
  });

  const branchOptions = useMemo(() => {
    if (!branchesResponse?.data || !Array.isArray(branchesResponse.data)) return [];
    return branchesResponse.data.map((b) => ({
      value: b._id || b.id,
      label: b.name,
    }));
  }, [branchesResponse]);

  const doctorOptions = useMemo(() => {
    if (!doctorsResponse?.data || !Array.isArray(doctorsResponse.data)) return [];
    return doctorsResponse.data.map((doc) => ({
      value: doc._id || doc.id,
      label: doc.name + (doc.specialty ? ` (${doc.specialty})` : ''),
    }));
  }, [doctorsResponse]);

  const patientOptions = useMemo(() => {
    if (!patientsResponse?.data || !Array.isArray(patientsResponse.data)) return [];
    return patientsResponse.data.map((p) => ({
      value: p._id || p.id,
      label: p.name + (p.phone ? ` (${p.phone})` : ''),
    }));
  }, [patientsResponse]);

  const typeOptions = useMemo(
    () => [
      { value: 'consultation', label: t('appointments.type.consultation') || 'Consultation' },
      { value: 'follow_up', label: t('appointments.type.follow_up') || 'Follow-Up' },
      { value: 'treatment', label: t('appointments.type.treatment') || 'Treatment' },
      { value: 'procedure', label: t('appointments.type.procedure') || 'Procedure' },
      { value: 'emergency', label: t('appointments.type.emergency') || 'Emergency' },
      { value: 'other', label: t('appointments.type.other') || 'Other' },
    ],
    [t]
  );

  const statusOptions = useMemo(
    () => [
      { value: 'scheduled', label: t('appointments.status.scheduled') || 'Scheduled' },
      { value: 'confirmed', label: t('appointments.status.confirmed') || 'Confirmed' },
      { value: 'checked_in', label: t('appointments.status.checked_in') || 'Checked In' },
      { value: 'in_progress', label: t('appointments.status.in_progress') || 'In Progress' },
      { value: 'completed', label: t('appointments.status.completed') || 'Completed' },
      { value: 'cancelled', label: t('appointments.status.cancelled') || 'Cancelled' },
      { value: 'no_show', label: t('appointments.status.no_show') || 'No Show' },
    ],
    [t]
  );

  // Yup validation schema with doctor schedule enforcement
  const AppointmentSchema = useMemo(
    () =>
      Yup.object().shape({
        patient: Yup.string().required(t('common.required_field')),
        doctor: Yup.string().required(t('common.required_field')),
        branch: Yup.string().required(t('common.required_field')),
        room: Yup.string().nullable().notRequired(),
        date: Yup.mixed()
          .required(t('common.required_field'))
          .test(
            'is-working-day',
            t('appointments.form.day_unavailable') || 'Selected doctor is not available on this day',
            function testWorkingDay(val) {
              const docId = this.parent.doctor;
              if (!val || !docId || !doctorsResponse?.data) return true;
              const doc = doctorsResponse.data.find((d) => (d._id || d.id) === docId);
              if (!doc?.workingDays?.length) return true;
              const dayIndex = dayjs(val).toDate().getDay();
              const dayName = DAY_NAMES[dayIndex];
              const allowedDays = doc.workingDays.map((d) => String(d).toLowerCase());
              return allowedDays.includes(dayName);
            }
          ),
        startTime: Yup.mixed()
          .required(t('common.required_field'))
          .test(
            'is-within-working-hours',
            t('appointments.form.time_unavailable') || 'Selected time is outside the doctor\'s working hours',
            function testWorkingHours(val) {
              const docId = this.parent.doctor;
              if (!val || !docId || !doctorsResponse?.data) return true;
              const doc = doctorsResponse.data.find((d) => (d._id || d.id) === docId);
              if (!doc?.workStartTime && !doc?.workEndTime) return true;
              const parsed = parseTimeStringToDate(val);
              if (!parsed) return true;
              const tMinutes = dayjs(parsed).hour() * 60 + dayjs(parsed).minute();
              if (doc.workStartTime) {
                const [sH, sM] = doc.workStartTime.split(':').map(Number);
                if (tMinutes < sH * 60 + sM) return false;
              }
              if (doc.workEndTime) {
                const [eH, eM] = doc.workEndTime.split(':').map(Number);
                if (tMinutes > eH * 60 + eM) return false;
              }
              return true;
            }
          ),
        endTime: Yup.mixed().nullable().notRequired(),
        duration: Yup.number()
          .min(5, t('appointments.form.duration_min_5') || 'Duration must be at least 5 minutes')
          .typeError(t('common.invalid_number') || 'Invalid number'),
        type: Yup.string().required(t('common.required_field')),
        status: Yup.string().required(t('common.required_field')),
        fee: Yup.number()
          .min(0, t('appointments.form.fee_min_0') || 'Fee cannot be negative')
          .nullable()
          .notRequired()
          .typeError(t('common.invalid_number') || 'Invalid number'),
        reason: Yup.string().nullable().notRequired(),
        notes: Yup.string().nullable().notRequired(),
      }),
    [t, doctorsResponse]
  );

  const methods = useForm({
    resolver: yupResolver(AppointmentSchema),
    defaultValues: {
      patient: '',
      doctor: '',
      branch: '',
      room: '',
      date: new Date(),
      startTime: null,
      endTime: null,
      duration: 30,
      type: 'consultation',
      status: 'scheduled',
      fee: 0,
      reason: '',
      notes: '',
    },
  });

  const {
    handleSubmit,
    reset,
    control,
    setValue,
    watch,
    formState: { errors },
  } = methods;

  const watchedDoctor = watch('doctor');
  const watchedStartTime = watch('startTime');
  const watchedDuration = watch('duration');
  const watchedType = watch('type');

  // Selected doctor schedule details
  const selectedDoctor = useMemo(() => {
    if (!watchedDoctor || !doctorsResponse?.data) return null;
    return (
      doctorsResponse.data.find(
        (d) => (d._id || d.id) === watchedDoctor
      ) || null
    );
  }, [watchedDoctor, doctorsResponse]);

  // Restrict available days strictly to the schedule configured for the selected doctor
  const isDayAvailable = useCallback(
    (candidateDate) => {
      if (!selectedDoctor?.workingDays || selectedDoctor.workingDays.length === 0) {
        return true;
      }
      const dayIndex = candidateDate.getDay();
      const dayName = DAY_NAMES[dayIndex];
      const allowedDays = selectedDoctor.workingDays.map((d) => String(d).toLowerCase());
      return allowedDays.includes(dayName);
    },
    [selectedDoctor]
  );

  // Restrict available times strictly to the schedule configured for the selected doctor
  const isTimeAvailable = useCallback(
    (candidateTime) => {
      if (!selectedDoctor?.workStartTime && !selectedDoctor?.workEndTime) {
        return true;
      }
      const timeObj = dayjs(candidateTime);
      const candidateMinutes = timeObj.hour() * 60 + timeObj.minute();

      if (selectedDoctor?.workStartTime) {
        const [sH, sM] = selectedDoctor.workStartTime.split(':').map(Number);
        if (candidateMinutes < sH * 60 + sM) return false;
      }

      if (selectedDoctor?.workEndTime) {
        const [eH, eM] = selectedDoctor.workEndTime.split(':').map(Number);
        if (candidateMinutes > eH * 60 + eM) return false;
      }

      return true;
    },
    [selectedDoctor]
  );

  const minTime = useMemo(() => {
    if (!selectedDoctor?.workStartTime) return undefined;
    return parseTimeStringToDate(selectedDoctor.workStartTime);
  }, [selectedDoctor?.workStartTime]);

  const maxTime = useMemo(() => {
    if (!selectedDoctor?.workEndTime) return undefined;
    return parseTimeStringToDate(selectedDoctor.workEndTime);
  }, [selectedDoctor?.workEndTime]);

  // Auto-fill branch & fee when doctor is selected
  useEffect(() => {
    if (!selectedDoctor) return;

    const currentBranch = methods.getValues('branch');
    if (!currentBranch && selectedDoctor.branch) {
      const docBranchId =
        typeof selectedDoctor.branch === 'object'
          ? selectedDoctor.branch._id || selectedDoctor.branch.id
          : selectedDoctor.branch;
      setValue('branch', docBranchId, { shouldValidate: true });
    }

    const currentFee = methods.getValues('fee');
    if (!currentFee || currentFee === 0) {
      const defaultFee =
        watchedType === 'follow_up'
          ? selectedDoctor.followUpFee || 0
          : selectedDoctor.consultationFee || 0;
      if (defaultFee > 0) {
        setValue('fee', defaultFee, { shouldValidate: true });
      }
    }
  }, [selectedDoctor, watchedType, methods, setValue]);

  // Adjust date and startTime when doctor schedule changes
  useEffect(() => {
    if (!selectedDoctor) return;

    // Check and auto-advance date to next available working day if current date is not a working day
    if (selectedDoctor.workingDays && selectedDoctor.workingDays.length > 0) {
      const currentDate = methods.getValues('date');
      if (currentDate) {
        const dateObj = dayjs(currentDate).toDate();
        if (!isDayAvailable(dateObj)) {
          const nextDay = dayjs(currentDate);
          for (let i = 1; i <= 7; i += 1) {
            const candidate = nextDay.add(i, 'day');
            if (isDayAvailable(candidate.toDate())) {
              setValue('date', candidate.toDate(), { shouldValidate: true });
              break;
            }
          }
        }
      }
    }

    // Check and adjust startTime to workStartTime if current time is outside working hours
    if (selectedDoctor.workStartTime) {
      const currentStart = methods.getValues('startTime');
      if (currentStart) {
        const parsedCurrent = parseTimeStringToDate(currentStart);
        if (parsedCurrent && !isTimeAvailable(parsedCurrent)) {
          setValue('startTime', parseTimeStringToDate(selectedDoctor.workStartTime), { shouldValidate: true });
        }
      } else {
        setValue('startTime', parseTimeStringToDate(selectedDoctor.workStartTime), { shouldValidate: true });
      }
    }
  }, [selectedDoctor, isDayAvailable, isTimeAvailable, methods, setValue]);

  // Auto-calculate endTime from startTime + duration
  useEffect(() => {
    if (!watchedStartTime) return;
    const parsedStart = parseTimeStringToDate(watchedStartTime);
    if (!parsedStart) return;

    const dur = Number(watchedDuration) || 30;
    const calculatedEnd = dayjs(parsedStart).add(dur, 'minute').toDate();
    setValue('endTime', calculatedEnd);
  }, [watchedStartTime, watchedDuration, setValue]);

  useEffect(() => {
    if (open) {
      if (data && (data._id || data.id)) {
        const patientVal =
          typeof data.patient === 'object' && data.patient !== null
            ? data.patient._id || data.patient.id
            : data.patient || '';

        const doctorVal =
          typeof data.doctor === 'object' && data.doctor !== null
            ? data.doctor._id || data.doctor.id
            : data.doctor || '';

        const branchVal =
          typeof data.branch === 'object' && data.branch !== null
            ? data.branch._id || data.branch.id
            : data.branch || '';

        reset({
          patient: patientVal,
          doctor: doctorVal,
          branch: branchVal,
          room: data.room || '',
          date: data.date ? dayjs(data.date).toDate() : new Date(),
          startTime: parseTimeStringToDate(data.startTime),
          endTime: parseTimeStringToDate(data.endTime),
          duration: data.duration !== undefined ? data.duration : 30,
          type: data.type || 'consultation',
          status: data.status || 'scheduled',
          fee: data.fee !== undefined ? data.fee : 0,
          reason: data.reason || '',
          notes: data.notes || '',
        });
      } else {
        reset({
          patient: '',
          doctor: '',
          branch: '',
          room: '',
          date: new Date(),
          startTime: null,
          endTime: null,
          duration: 30,
          type: 'consultation',
          status: 'scheduled',
          fee: 0,
          reason: '',
          notes: '',
        });
      }
    }
  }, [open, data, reset]);

  const onSubmit = handleSubmit(
    async (formValues) => {
      setLoading(true);

      const appointmentId = data?._id || data?.id;
      const targetDate = formatDateToISO(formValues.date);
      const targetStartTime = formatTime(formValues.startTime);
      let targetEndTime = formatTime(formValues.endTime);

      if (!targetEndTime && targetStartTime) {
        const parsedStart = parseTimeStringToDate(formValues.startTime);
        if (parsedStart) {
          const dur = Number(formValues.duration) || 30;
          targetEndTime = dayjs(parsedStart).add(dur, 'minute').format('HH:mm');
        }
      }

      // Check doctor availability & schedule conflict
      if (formValues.doctor && targetDate && targetStartTime && targetEndTime) {
        try {
          const existingRes = await AppointmentApiEndpoints.getAllAppointments({
            doctor: formValues.doctor,
            date: targetDate,
            limit: 100,
          });

          let existingList = [];
          if (Array.isArray(existingRes?.data)) {
            existingList = existingRes.data;
          } else if (Array.isArray(existingRes?.appointments)) {
            existingList = existingRes.appointments;
          } else if (Array.isArray(existingRes)) {
            existingList = existingRes;
          }

          const hasConflict = existingList.some((appt) => {
            const apptId = appt._id || appt.id;
            if (appointmentId && String(apptId) === String(appointmentId)) {
              return false;
            }
            if (appt.status === 'cancelled' || appt.status === 'no_show') {
              return false;
            }

            const apptStart = formatTime(appt.startTime);
            let apptEnd = formatTime(appt.endTime);
            if (!apptEnd && apptStart && appt.duration) {
              const parsed = parseTimeStringToDate(apptStart);
              if (parsed) {
                apptEnd = dayjs(parsed).add(appt.duration, 'minute').format('HH:mm');
              }
            }

            if (!apptStart || !apptEnd) return false;

            // Overlap check: targetStartTime < apptEnd && targetEndTime > apptStart
            return targetStartTime < apptEnd && targetEndTime > apptStart;
          });

          if (hasConflict) {
            const conflictMsg =
              t('appointments.form.doctor_busy_error') ||
              'The doctor already has an appointment scheduled at this time. Please select another slot.';
            methods.setError('startTime', {
              type: 'manual',
              message: conflictMsg,
            });
            enqueueSnackbar(conflictMsg, { variant: 'error' });
            setLoading(false);
            return;
          }
        } catch (checkErr) {
          console.error('Doctor conflict check error:', checkErr);
        }
      }

      const payload = {
        patient: formValues.patient,
        doctor: formValues.doctor,
        branch: formValues.branch,
        room: formValues.room || undefined,
        date: targetDate,
        startTime: targetStartTime,
        endTime: targetEndTime,
        duration: Number(formValues.duration) || 30,
        type: formValues.type,
        status: formValues.status,
        fee: Number(formValues.fee) || 0,
        reason: formValues.reason || '',
        notes: formValues.notes || '',
      };

      if (data) {
        payload._id = appointmentId;
      }

      try {
        if (data) {
          await AppointmentApiEndpoints.editAppointment(payload);
        } else {
          await AppointmentApiEndpoints.createAppointment(payload);
        }

        enqueueSnackbar(
          data
            ? t('appointments.form.appointment_updated_successfully')
            : t('appointments.form.appointment_created_successfully')
        );
        handleClose();
        queryClient.invalidateQueries({ queryKey: ['all-appointments'] });
        queryClient.invalidateQueries({ queryKey: ['appointment-summary'] });
      } catch (error) {
        const errorMsg = error?.response?.data?.message || error?.message || t('common.toast_err');
        enqueueSnackbar(errorMsg, { variant: 'error' });
      } finally {
        setLoading(false);
      }
    },
    () => {}
  );

  return {
    t,
    loading,
    methods,
    control,
    errors,
    branchOptions,
    doctorOptions,
    patientOptions,
    typeOptions,
    statusOptions,
    selectedDoctor,
    filterDate: isDayAvailable,
    filterTime: isTimeAvailable,
    minTime,
    maxTime,
    onSubmit,
  };
}
