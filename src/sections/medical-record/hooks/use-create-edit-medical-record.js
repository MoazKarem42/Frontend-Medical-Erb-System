import dayjs from 'dayjs';
import * as Yup from 'yup';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useMemo, useState, useEffect, useCallback } from 'react';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import { useGetAllClinics } from 'src/services/clinic/queries';
import { useGetAllDoctors } from 'src/services/doctor/queries';
import { useGetAllBranches } from 'src/services/branch/queries';
import { useGetAllPatients } from 'src/services/patient/queries';
import MedicalRecordApiEndpoints from 'src/services/medical-record/api';
import { useGetAllAppointments } from 'src/services/appointment/queries';

export default function useCreateEditMedicalRecord({
  handleClose,
  open,
  data,
  id,
  onDeleteAttachmentConfirm,
}) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const [newFiles, setNewFiles] = useState([]);
  const [existingAttachments, setExistingAttachments] = useState([]);

  // Fetch dropdown options
  const { data: clinicsResponse } = useGetAllClinics(i18next.language, Boolean(open), {
    limit: 100,
  });
  const { data: branchesResponse } = useGetAllBranches(i18next.language, Boolean(open), {
    limit: 100,
  });
  const { data: doctorsResponse } = useGetAllDoctors(i18next.language, Boolean(open), {
    limit: 100,
  });
  const { data: patientsResponse } = useGetAllPatients(i18next.language, Boolean(open), {
    limit: 100,
  });
  const { data: appointmentsResponse } = useGetAllAppointments(i18next.language, Boolean(open), {
    limit: 100,
  });

  const clinicOptions = useMemo(() => {
    if (!clinicsResponse?.data || !Array.isArray(clinicsResponse.data)) return [];
    return clinicsResponse.data.map((c) => ({
      value: c._id || c.id,
      label: c.name,
    }));
  }, [clinicsResponse]);

  const branchOptions = useMemo(() => {
    if (!branchesResponse?.data || !Array.isArray(branchesResponse.data)) return [];
    return branchesResponse.data.map((b) => ({
      value: b._id || b.id,
      label: b.name,
    }));
  }, [branchesResponse]);

  const doctorOptions = useMemo(() => {
    if (!doctorsResponse?.data || !Array.isArray(doctorsResponse.data)) return [];
    return doctorsResponse.data.map((d) => ({
      value: d._id || d.id,
      label: d.name + (d.specialty ? ` (${d.specialty})` : ''),
    }));
  }, [doctorsResponse]);

  const patientOptions = useMemo(() => {
    if (!patientsResponse?.data || !Array.isArray(patientsResponse.data)) return [];
    return patientsResponse.data.map((p) => ({
      value: p._id || p.id,
      label: p.name + (p.phone ? ` (${p.phone})` : ''),
    }));
  }, [patientsResponse]);

  const appointmentOptions = useMemo(() => {
    if (!appointmentsResponse?.data?.data && !Array.isArray(appointmentsResponse?.data)) return [];
    const list = appointmentsResponse?.data?.data || appointmentsResponse?.data || [];
    return list.map((a) => {
      const patientName = typeof a.patient === 'object' ? a.patient?.name : 'Patient';
      const docName = typeof a.doctor === 'object' ? a.doctor?.name : 'Doctor';
      const dateStr = a.date ? dayjs(a.date).format('YYYY-MM-DD') : '';
      return {
        value: a._id || a.id,
        label: `${dateStr} - ${patientName} / Dr. ${docName}`,
      };
    });
  }, [appointmentsResponse]);

  const MedicalRecordSchema = useMemo(
    () =>
      Yup.object().shape({
        clinic: Yup.string().required(t('common.required_field')),
        patient: Yup.string().required(t('common.required_field')),
        doctor: Yup.string().required(t('common.required_field')),
        branch: Yup.string().nullable().notRequired(),
        appointment: Yup.string().nullable().notRequired(),
        title: Yup.string()
          .max(150, t('common.max_characters', { count: 150 }))
          .nullable()
          .notRequired(),
        diagnosis: Yup.string().nullable().notRequired(),
        note: Yup.string().nullable().notRequired(),
        visitDate: Yup.mixed().nullable().notRequired(),
        isPrinted: Yup.boolean().default(false),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(MedicalRecordSchema),
    defaultValues: {
      clinic: '',
      patient: id || '', // استخدام الـ id القادم من البروبس كقيمة افتراضية للمريض لو وجد
      doctor: '',
      branch: '',
      appointment: '',
      title: '',
      diagnosis: '',
      note: '',
      visitDate: new Date(),
      isPrinted: false,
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

  // Auto-fill clinic/branch when doctor is selected
  useEffect(() => {
    if (!watchedDoctor || !doctorsResponse?.data) return;
    const doc = doctorsResponse.data.find((d) => (d._id || d.id) === watchedDoctor);
    if (doc?.clinic) {
      const currentClinic = methods.getValues('clinic');
      if (!currentClinic) {
        const cId = typeof doc.clinic === 'object' ? doc.clinic._id || doc.clinic.id : doc.clinic;
        setValue('clinic', cId, { shouldValidate: true });
      }
    }
    if (doc?.branch) {
      const currentBranch = methods.getValues('branch');
      if (!currentBranch) {
        const bId = typeof doc.branch === 'object' ? doc.branch._id || doc.branch.id : doc.branch;
        setValue('branch', bId, { shouldValidate: true });
      }
    }
  }, [watchedDoctor, doctorsResponse, methods, setValue]);

  // Reset form when modal opens
  useEffect(() => {
    if (open) {
      if (data && (data._id || data.id)) {
        const clinicVal =
          typeof data.clinic === 'object' && data.clinic !== null
            ? data.clinic._id || data.clinic.id
            : data.clinic || '';

        const patientVal =
          typeof data.patient === 'object' && data.patient !== null
            ? data.patient._id || data.patient.id
            : data.patient || id || ''; // استخدام الـ id لو لم يوجد في الـ data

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

        let dateVal = new Date();
        if (data.visitDate) {
          dateVal = dayjs(data.visitDate).toDate();
        } else if (data.createdAt) {
          dateVal = dayjs(data.createdAt).toDate();
        }

        reset({
          clinic: clinicVal,
          patient: patientVal,
          doctor: doctorVal,
          branch: branchVal,
          appointment: appointmentVal,
          title: data.title || '',
          diagnosis: data.diagnosis || '',
          note: data.note || '',
          visitDate: dateVal,
          isPrinted: Boolean(data.isPrinted),
        });

        setExistingAttachments(Array.isArray(data.attachments) ? data.attachments : []);
        setNewFiles([]);
      } else {
        reset({
          clinic: '',
          patient: id || '',
          doctor: '',
          branch: '',
          appointment: '',
          title: '',
          diagnosis: '',
          note: '',
          visitDate: new Date(),
          isPrinted: false,
        });
        setExistingAttachments([]);
        setNewFiles([]);
      }
    }
  }, [open, data, id, reset]);

  // Handle drop files
  const handleDrop = useCallback(
    (acceptedFiles) => {
      const maxAllowed = 10 - existingAttachments.length;
      if (maxAllowed <= 0) {
        enqueueSnackbar(t('medical_records.form.max_attachments_warning'), { variant: 'warning' });
        return;
      }

      const filesToAdd = acceptedFiles.slice(0, maxAllowed);
      setNewFiles((prev) => [...prev, ...filesToAdd]);
    },
    [existingAttachments.length, enqueueSnackbar, t]
  );

  const handleRemoveFile = (inputFile) => {
    setNewFiles((prev) => prev.filter((file) => file !== inputFile));
  };

  const handleRemoveAllFiles = () => {
    setNewFiles([]);
  };

  const handleDeleteExistingAttachment = (attachment) => {
    if (onDeleteAttachmentConfirm && data) {
      onDeleteAttachmentConfirm({
        recordId: data._id || data.id,
        attachmentId: attachment._id || attachment.id,
      });
    }
  };

  const onSubmit = handleSubmit((formValues) => {
    setLoading(true);

    const recordId = data?._id || data?.id;

    const formData = new FormData();
    formData.append('clinic', formValues.clinic);

    formData.append('patient', id || formValues.patient);

    formData.append('doctor', formValues.doctor);

    if (formValues.branch) formData.append('branch', formValues.branch);
    if (formValues.appointment) formData.append('appointment', formValues.appointment);
    if (formValues.title) formData.append('title', formValues.title);
    if (formValues.diagnosis) formData.append('diagnosis', formValues.diagnosis);
    if (formValues.note) formData.append('note', formValues.note);
    if (formValues.visitDate) {
      formData.append('visitDate', dayjs(formValues.visitDate).toISOString());
    }
    formData.append('isPrinted', formValues.isPrinted ? 'true' : 'false');

    // Append new attachment files
    newFiles.forEach((file) => {
      formData.append('attachments', file);
    });

    if (data) {
      formData.append('_id', recordId);
    }

    const action = data
      ? MedicalRecordApiEndpoints.editMedicalRecord(formData)
      : MedicalRecordApiEndpoints.createMedicalRecord(formData);

    action
      .then(() => {
        enqueueSnackbar(
          data
            ? t('medical_records.form.record_updated_successfully')
            : t('medical_records.form.record_created_successfully')
        );
        handleClose();
        queryClient.invalidateQueries({ queryKey: ['all-medical-records'] });
      })
      .catch((error) => {
        const errorMsg = error?.response?.data?.message || error?.message || t('common.toast_err');
        enqueueSnackbar(errorMsg, { variant: 'error' });
      })
      .finally(() => {
        setLoading(false);
      });
  });

  return {
    t,
    loading,
    methods,
    control,
    errors,
    newFiles,
    existingAttachments,
    clinicOptions,
    branchOptions,
    doctorOptions,
    patientOptions,
    appointmentOptions,
    handleDrop,
    handleRemoveFile,
    handleRemoveAllFiles,
    handleDeleteExistingAttachment,
    onSubmit,
  };
}
