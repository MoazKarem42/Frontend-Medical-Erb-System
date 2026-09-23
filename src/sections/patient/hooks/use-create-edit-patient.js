import dayjs from 'dayjs';
import * as Yup from 'yup';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useMemo, useState, useEffect, useCallback } from 'react';

import { queryClient } from 'src/utils/react-query';
import { useAuthContext } from 'src/auth/hooks';

import { useTranslate } from 'src/locales';
import PatientApiEndpoints from 'src/services/patient/api';
import { useGetAllBranches } from 'src/services/branch/queries';
import usePatientPhotoUpload from './use-patient-photo-upload';

const formatDateToISO = (date) => {
  if (!date) return '';
  if (dayjs(date).isValid()) {
    return dayjs(date).format('YYYY-MM-DD');
  }
  return '';
};

export default function usePatientCreateEditPopup({ handleClose, open, data }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const { clinicId } = useAuthContext();

  const {
    photoData,
    photoPreview,
    progress: photoProgress,
    isUploading: isPhotoUploading,
    handleDropPhoto,
    handleRemovePhoto,
    reset: resetPhoto,
  } = usePatientPhotoUpload(data?.photo || null);

  const { data: branchesResponse } = useGetAllBranches(i18next.language, Boolean(open), {
    limit: 100,
  });

  const branchOptions = useMemo(() => {
    if (!branchesResponse?.data || !Array.isArray(branchesResponse.data)) return [];
    return branchesResponse.data.map((b) => ({
      value: b._id || b.id,
      label: b.name,
    }));
  }, [branchesResponse]);

  const genderOptions = useMemo(
    () => [
      { value: 'male', label: t('patients.gender.male') || 'Male' },
      { value: 'female', label: t('patients.gender.female') || 'Female' },
    ],
    [t]
  );

  const maritalStatusOptions = useMemo(
    () => [
      { value: 'single', label: t('patients.marital_status.single') || 'Single' },
      { value: 'married', label: t('patients.marital_status.married') || 'Married' },
    ],
    [t]
  );

  const PatientSchema = useMemo(
    () =>
      Yup.object().shape({
        branch: Yup.string().required(t('common.required_field')),
        name: Yup.string()
          .required(t('common.required_field'))
          .min(2, t('common.min_2_chars') || 'Must be at least 2 characters')
          .max(100, t('common.max_100_chars') || 'Must be at most 100 characters'),
        phone: Yup.string()
          .required(t('common.required_field'))
          .test(
            'egyptian-phone',
            t('patients.form.phone_invalid') || 'Invalid Egyptian phone format',
            (value) => {
              if (!value) return false;
              return /^01[0125][0-9]{8}$/.test(value);
            }
          ),
        email: Yup.string()
          .nullable()
          .notRequired()
          .test('valid-email', t('common.email_invalid') || 'Invalid email format', (value) => {
            if (!value) return true;
            return Yup.string().email().isValidSync(value);
          }),
        gender: Yup.string().nullable().notRequired(),
        dateOfBirth: Yup.mixed().nullable().notRequired(),
        maritalStatus: Yup.string().nullable().notRequired(),
        nationalId: Yup.string()
          .nullable()
          .notRequired()
          .test(
            'national-id-14-digits',
            t('patients.form.national_id_invalid') || 'National ID must be exactly 14 digits',
            (value) => {
              if (!value) return true;
              return /^[0-9]{14}$/.test(value);
            }
          ),
        address: Yup.string().nullable().notRequired(),
        notes: Yup.string().nullable().notRequired(),
        photo: Yup.mixed().nullable().notRequired(),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(PatientSchema),
    defaultValues: {
      branch: '',
      name: '',
      phone: '',
      email: '',
      gender: '',
      dateOfBirth: null,
      maritalStatus: '',
      nationalId: '',
      address: '',
      notes: '',
      photo: null,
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

  useEffect(() => {
    if (open) {
      if (data && (data._id || data.id)) {
        const branchVal =
          typeof data.branch === 'object' && data.branch !== null
            ? data.branch._id || data.branch.id
            : data.branch || '';

        reset({
          branch: branchVal,
          name: data.name || '',
          phone: data.phone || '',
          email: data.email || '',
          gender: data.gender || '',
          dateOfBirth: data.dateOfBirth ? dayjs(data.dateOfBirth).toDate() : null,
          maritalStatus: data.maritalStatus || '',
          nationalId: data.nationalId || '',
          address: data.address || '',
          notes: data.notes || '',
          photo: data.photo || null,
        });
      } else {
        reset({
          branch: '',
          name: '',
          phone: '',
          email: '',
          gender: '',
          dateOfBirth: null,
          maritalStatus: '',
          nationalId: '',
          address: '',
          notes: '',
          photo: null,
        });
        resetPhoto();
      }
    }
  }, [open, data, reset, resetPhoto]);

  const onSubmit = handleSubmit((formValues) => {
    if (isPhotoUploading) {
      enqueueSnackbar(
        t('patients.form.uploading_photo_warning') || 'Please wait for photo to finish uploading',
        { variant: 'warning' }
      );
      return;
    }

    setLoading(true);

    const patientId = data?._id || data?.id;

    const jsonPayload = {
      branch: formValues.branch,
      name: formValues.name.trim(),
      phone: formValues.phone.trim(),
      clinicId,
      email: formValues.email?.trim() || undefined,
      gender: formValues.gender || undefined,
      dateOfBirth: formValues.dateOfBirth ? formatDateToISO(formValues.dateOfBirth) : undefined,
      maritalStatus: formValues.maritalStatus || undefined,
      nationalId: formValues.nationalId || undefined,
      address: formValues.address?.trim() || undefined,
      notes: formValues.notes?.trim() || undefined,
      photo: photoData ? photoData.url || photoData : null,
    };

    if (data) {
      jsonPayload._id = patientId;
    }

    (data
      ? PatientApiEndpoints.editPatient(jsonPayload)
      : PatientApiEndpoints.createPatient(jsonPayload)
    )
      .then(() => {
        enqueueSnackbar(
          data
            ? t('patients.form.patient_updated_successfully')
            : t('patients.form.patient_created_successfully')
        );
        handleClose();
        queryClient.invalidateQueries({ queryKey: ['all-patients'] });
        queryClient.invalidateQueries({ queryKey: ['patient-details'] });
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
    branchOptions,
    genderOptions,
    maritalStatusOptions,
    photoPreview,
    photoProgress,
    isPhotoUploading,
    handleDropPhoto,
    handleRemovePhoto,
    onSubmit,
  };
}