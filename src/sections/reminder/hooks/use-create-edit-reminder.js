import * as Yup from 'yup';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import ReminderApiEndpoints from 'src/services/reminder/api';
import { useGetAllDoctors } from 'src/services/doctor/queries';
import { useGetAllBranches } from 'src/services/branch/queries';
import { useGetAllPatients } from 'src/services/patient/queries';
import { useGetAllAppointments } from 'src/services/appointment/queries';

// ----------------------------------------------------------------------

export default function useCreateEditReminder({ handleClose, open, data, patientId = null }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  // Dropdown data
  const { data: patientsResponse } = useGetAllPatients(i18next.language, Boolean(open), { limit: 100 });
  const { data: doctorsResponse } = useGetAllDoctors(i18next.language, Boolean(open), { limit: 100 });
  const { data: branchesResponse } = useGetAllBranches(i18next.language, Boolean(open), { limit: 100 });
  const { data: appointmentsResponse } = useGetAllAppointments(i18next.language, Boolean(open), { limit: 100 });

  const patientOptions = useMemo(() => {
    const list = patientsResponse?.data?.data || patientsResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((item) => ({
      value: item._id || item.id,
      label: item.name ? `${item.name} (${item.phone || '-'})` : 'Patient',
    }));
  }, [patientsResponse]);

  const doctorOptions = useMemo(() => {
    const list = doctorsResponse?.data?.data || doctorsResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((item) => ({
      value: item._id || item.id,
      label: item.name ? `Dr. ${item.name}` : 'Doctor',
    }));
  }, [doctorsResponse]);

  const branchOptions = useMemo(() => {
    const list = branchesResponse?.data?.data || branchesResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((item) => ({
      value: item._id || item.id,
      label: item.name || 'Branch',
    }));
  }, [branchesResponse]);

  const appointmentOptions = useMemo(() => {
    const list = appointmentsResponse?.data?.data || appointmentsResponse?.data || [];
    if (!Array.isArray(list)) return [];
    return list.map((item) => ({
      value: item._id || item.id,
      label: `${item.date ? new Date(item.date).toLocaleDateString() : 'Appointment'} - ${item.startTime || ''} (${item.patient?.name || 'Patient'})`,
    }));
  }, [appointmentsResponse]);

  const ReminderSchema = Yup.object().shape({
    patient: Yup.string().required(t('common.required_field')),
    doctor: Yup.string().nullable().notRequired(),
    branch: Yup.string().required(t('common.required_field')),
    appointment: Yup.string().nullable().notRequired(),
    type: Yup.string().required(t('common.required_field')),
    message: Yup.string().nullable().notRequired(),
    reminderDate: Yup.mixed().required(t('common.required_field')),
  });

  const methods = useForm({
    resolver: yupResolver(ReminderSchema),
    defaultValues: {
      patient: patientId || '',
      doctor: '',
      branch: '',
      appointment: '',
      type: 'custom',
      message: '',
      reminderDate: new Date(),
    },
  });

  const { reset, watch, handleSubmit } = methods;
  const watchedType = watch('type');

  // Reset values when modal opens or edit data changes
  useEffect(() => {
    if (open) {
      if (data && (data._id || data.id)) {
        const patientVal =
          typeof data.patient === 'object' && data.patient !== null
            ? data.patient._id || data.patient.id
            : data.patient || patientId || '';

        const doctorVal =
          typeof data.doctor === 'object' && data.doctor !== null
            ? data.doctor._id || data.doctor.id
            : data.doctor || '';

        const branchVal =
          typeof data.branch === 'object' && data.branch !== null
            ? data.branch._id || data.branch.id
            : data.branch || '';

        const appointmentVal =
          typeof data.appointment === 'object' && data.appointment !== null
            ? data.appointment._id || data.appointment.id
            : data.appointment || '';

        reset({
          patient: patientVal,
          doctor: doctorVal,
          branch: branchVal,
          appointment: appointmentVal,
          type: data.type || 'custom',
          message: data.message || '',
          reminderDate: data.reminderDate ? new Date(data.reminderDate) : new Date(),
        });
      } else {
        reset({
          patient: patientId || '',
          doctor: '',
          branch: '',
          appointment: '',
          type: 'custom',
          message: '',
          reminderDate: new Date(),
        });
      }
    }
  }, [open, data, patientId, reset]);

  const onSubmit = handleSubmit(async (formValues) => {
    try {
      setLoading(true);

      const payload = {
        patient: formValues.patient,
        branch: formValues.branch,
        type: formValues.type,
        reminderDate: new Date(formValues.reminderDate).toISOString(),
        message: formValues.message ? formValues.message.trim() : '',
      };

      if (formValues.doctor) payload.doctor = formValues.doctor;
      if (formValues.type === 'appointment' && formValues.appointment) {
        payload.appointment = formValues.appointment;
      }

      if (data && (data._id || data.id)) {
        payload._id = data._id || data.id;
        await ReminderApiEndpoints.editReminder(payload);
        enqueueSnackbar(t('reminders.toast.updated') || 'Reminder updated successfully');
      } else {
        await ReminderApiEndpoints.createReminder(payload);
        enqueueSnackbar(t('reminders.toast.created') || 'Reminder created successfully');
      }

      queryClient.invalidateQueries({ queryKey: ['all-reminders'] });
      queryClient.invalidateQueries({ queryKey: ['due-reminders'] });

      handleClose();
    } catch (err) {
      const errorMsg = err?.response?.data?.message || err?.message || t('common.toast_err');
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  });

  return {
    methods,
    loading,
    t,
    watchedType,
    patientOptions,
    doctorOptions,
    branchOptions,
    appointmentOptions,
    onSubmit,
  };
}
