import dayjs from 'dayjs';
import * as Yup from 'yup';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useMemo, useEffect, useCallback } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllClinics } from 'src/services/clinic/queries';
import { useGetAllDoctors } from 'src/services/doctor/queries';
import { useGetConfirmedAppointments } from 'src/services/appointment/queries';
import { useCreateMedicalRecordMutation } from 'src/services/medical-record/queries';

export default function useCreateMedicalRecordFromAppointment({
  handleClose,
  open,
  defaultAppointment = null,
}) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();

  // Queries for confirmed appointments and fallbacks
  const { data: confirmedResponse, isLoading: isLoadingAppointments } = useGetConfirmedAppointments(
    i18next.language,
    Boolean(open)
  );
  const { data: clinicsResponse } = useGetAllClinics(i18next.language, Boolean(open), {
    limit: 50,
  });
  const { data: doctorsResponse } = useGetAllDoctors(i18next.language, Boolean(open), {
    limit: 100,
  });

  const createMutation = useCreateMedicalRecordMutation();

  // Extract raw appointments list and filter strictly to 'confirmed'
  const confirmedAppointments = useMemo(() => {
    const raw =
      confirmedResponse?.data?.data?.data ||
      confirmedResponse?.data?.data ||
      confirmedResponse?.data ||
      [];
    if (!Array.isArray(raw)) return [];
    return raw.filter((item) => item?.status === 'confirmed');
  }, [confirmedResponse]);

  // Format dropdown options
  const appointmentOptions = useMemo(() => {
    return confirmedAppointments.map((apt) => {
      const patientName =
        typeof apt.patient === 'object' && apt.patient !== null
          ? apt.patient.name
          : apt.patient || t('appointments.quick_record_modal.patient');
      const doctorName =
        typeof apt.doctor === 'object' && apt.doctor !== null
          ? apt.doctor.name
          : apt.doctor || t('appointments.quick_record_modal.doctor');
      const dateStr =
        apt.date && dayjs(apt.date).isValid() ? dayjs(apt.date).format('YYYY-MM-DD') : '';
      const timeStr = apt.startTime
        ? ` (${apt.startTime}${apt.endTime ? ` - ${apt.endTime}` : ''})`
        : '';

      return {
        value: apt._id || apt.id,
        label: `${dateStr}${timeStr} - ${patientName} / Dr. ${doctorName}`,
      };
    });
  }, [confirmedAppointments, t]);

  const QuickMedicalRecordSchema = useMemo(
    () =>
      Yup.object().shape({
        appointment: Yup.string().required(t('common.required_field')),
        clinic: Yup.string().required(t('common.required_field')),
        patient: Yup.string().required(t('common.required_field')),
        doctor: Yup.string().required(t('common.required_field')),
        branch: Yup.string().nullable().notRequired(),
        title: Yup.string()
          .max(150, t('common.max_characters', { count: 150 }))
          .nullable()
          .notRequired(),
        diagnosis: Yup.string().nullable().notRequired(),
        note: Yup.string().nullable().notRequired(),
        visitDate: Yup.mixed().nullable().notRequired(),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(QuickMedicalRecordSchema),
    defaultValues: {
      appointment: '',
      clinic: '',
      patient: '',
      doctor: '',
      branch: '',
      title: '',
      diagnosis: '',
      note: '',
      visitDate: new Date(),
    },
  });

  const {
    handleSubmit,
    reset,
    control,
    setValue,
    watch,
    getValues,
    formState: { errors },
  } = methods;

  const watchedAppointmentId = watch('appointment');

  // Selected appointment object from confirmed list
  const selectedAppointment = useMemo(() => {
    if (!watchedAppointmentId) return null;
    return confirmedAppointments.find((a) => (a._id || a.id) === watchedAppointmentId) || null;
  }, [watchedAppointmentId, confirmedAppointments]);

  // Formatted preview details for the UI summary card
  const selectedAppointmentDetails = useMemo(() => {
    if (!selectedAppointment) return null;

    const patient = selectedAppointment.patient;
    const doctor = selectedAppointment.doctor;
    const branch = selectedAppointment.branch;

    const patientName =
      typeof patient === 'object' && patient !== null ? patient.name : patient || '-';
    const patientPhone = typeof patient === 'object' && patient !== null ? patient.phone : '';
    const doctorName = typeof doctor === 'object' && doctor !== null ? doctor.name : doctor || '-';
    const doctorSpecialty = typeof doctor === 'object' && doctor !== null ? doctor.specialty : '';
    const branchName = typeof branch === 'object' && branch !== null ? branch.name : branch || '-';
    const formattedDate =
      selectedAppointment.date && dayjs(selectedAppointment.date).isValid()
        ? dayjs(selectedAppointment.date).format('DD MMM YYYY')
        : selectedAppointment.date || '-';
    const timeRange = selectedAppointment.startTime
      ? `${selectedAppointment.startTime}${selectedAppointment.endTime ? ` - ${selectedAppointment.endTime}` : ''}`
      : '-';

    return {
      patientName,
      patientPhone,
      doctorName,
      doctorSpecialty,
      branchName,
      formattedDate,
      timeRange,
      duration: selectedAppointment.duration || 30,
      type: selectedAppointment.type || 'consultation',
      reason: selectedAppointment.reason || '',
      notes: selectedAppointment.notes || '',
    };
  }, [selectedAppointment]);

  // Helper to resolve clinic ID
  const resolveClinicId = useCallback(
    (apt) => {
      // 1. Check appointment clinic
      if (apt?.clinic) {
        return typeof apt.clinic === 'object' ? apt.clinic._id || apt.clinic.id : apt.clinic;
      }
      // 2. Check doctor's clinic from populated appointment
      if (apt?.doctor?.clinic) {
        return typeof apt.doctor.clinic === 'object'
          ? apt.doctor.clinic._id || apt.doctor.clinic.id
          : apt.doctor.clinic;
      }
      // 3. Check doctors list query
      const docId = typeof apt?.doctor === 'object' ? apt.doctor._id || apt.doctor.id : apt?.doctor;
      if (docId && Array.isArray(doctorsResponse?.data)) {
        const foundDoc = doctorsResponse.data.find((d) => (d._id || d.id) === docId);
        if (foundDoc?.clinic) {
          return typeof foundDoc.clinic === 'object'
            ? foundDoc.clinic._id || foundDoc.clinic.id
            : foundDoc.clinic;
        }
      }
      // 4. Fallback to first available clinic
      const clinicList = clinicsResponse?.data?.data || clinicsResponse?.data || [];
      if (Array.isArray(clinicList) && clinicList.length > 0) {
        return clinicList[0]._id || clinicList[0].id;
      }
      return '';
    },
    [doctorsResponse, clinicsResponse]
  );

  // Auto-extract and populate fields when appointment is selected
  useEffect(() => {
    if (!selectedAppointment) return;

    const patientId =
      typeof selectedAppointment.patient === 'object' && selectedAppointment.patient !== null
        ? selectedAppointment.patient._id || selectedAppointment.patient.id
        : selectedAppointment.patient || '';

    const doctorId =
      typeof selectedAppointment.doctor === 'object' && selectedAppointment.doctor !== null
        ? selectedAppointment.doctor._id || selectedAppointment.doctor.id
        : selectedAppointment.doctor || '';

    const branchId =
      typeof selectedAppointment.branch === 'object' && selectedAppointment.branch !== null
        ? selectedAppointment.branch._id || selectedAppointment.branch.id
        : selectedAppointment.branch || '';

    const clinicId = resolveClinicId(selectedAppointment);

    setValue('patient', patientId, { shouldValidate: true });
    setValue('doctor', doctorId, { shouldValidate: true });
    setValue('branch', branchId, { shouldValidate: true });
    if (clinicId) {
      setValue('clinic', clinicId, { shouldValidate: true });
    }

    if (selectedAppointment.date) {
      setValue('visitDate', dayjs(selectedAppointment.date).toDate(), { shouldValidate: true });
    }

    // Auto-populate default title if not manually touched
    const currentTitle = getValues('title');
    if (!currentTitle) {
      const patientName =
        typeof selectedAppointment.patient === 'object'
          ? selectedAppointment.patient.name
          : 'Patient';
      const defaultTitle =
        selectedAppointment.reason ||
        `${patientName} - ${selectedAppointment.type || 'Consultation'}`;
      setValue('title', defaultTitle, { shouldValidate: true });
    }

    // Auto-populate note if appointment has notes and form note is empty
    const currentNote = getValues('note');
    if (!currentNote && selectedAppointment.notes) {
      setValue('note', selectedAppointment.notes, { shouldValidate: true });
    }
  }, [selectedAppointment, resolveClinicId, setValue, getValues]);

  // Reset form when modal opens or closes
  useEffect(() => {
    if (open) {
      const initialAppointmentId = defaultAppointment?._id || defaultAppointment?.id || '';
      reset({
        appointment: initialAppointmentId,
        clinic: '',
        patient: '',
        doctor: '',
        branch: '',
        title: '',
        diagnosis: '',
        note: '',
        visitDate: new Date(),
      });
    } else {
      reset({
        appointment: '',
        clinic: '',
        patient: '',
        doctor: '',
        branch: '',
        title: '',
        diagnosis: '',
        note: '',
        visitDate: new Date(),
      });
    }
  }, [open, defaultAppointment, reset]);

  // Form submission handler
  const onSubmit = handleSubmit(async (formValues) => {
    try {
      const formData = new FormData();
      formData.append('clinic', formValues.clinic);
      formData.append('patient', formValues.patient);
      formData.append('doctor', formValues.doctor);

      if (formValues.branch) formData.append('branch', formValues.branch);
      if (formValues.appointment) formData.append('appointment', formValues.appointment);
      if (formValues.title) formData.append('title', formValues.title);
      if (formValues.diagnosis) formData.append('diagnosis', formValues.diagnosis);
      if (formValues.note) formData.append('note', formValues.note);
      if (formValues.visitDate) {
        formData.append('visitDate', dayjs(formValues.visitDate).toISOString());
      }
      formData.append('isPrinted', 'false');

      await createMutation.mutateAsync(formData);

      enqueueSnackbar(
        t('appointments.quick_record_modal.success_toast') ||
          t('medical_records.form.record_created_successfully') ||
          'Medical record created successfully',
        { variant: 'success' }
      );
      handleClose();
      reset();
    } catch (error) {
      const errorMsg = error?.response?.data?.message || error?.message || t('common.toast_err');
      enqueueSnackbar(errorMsg, { variant: 'error' });
    }
  });

  return {
    t,
    methods,
    control,
    errors,
    loading: createMutation.isPending,
    isLoadingAppointments,
    appointmentOptions,
    confirmedAppointments,
    selectedAppointment,
    selectedAppointmentDetails,
    watchedAppointmentId,
    onSubmit,
  };
}
