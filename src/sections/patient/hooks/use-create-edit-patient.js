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

  const photoValue = watch('photo');

  const photoPreview = useMemo(() => {
    if (!photoValue) return null;
    if (typeof photoValue === 'string') return photoValue;
    if (photoValue instanceof File || photoValue instanceof Blob) {
      return photoValue.preview || URL.createObjectURL(photoValue);
    }
    return photoValue?.preview || null;
  }, [photoValue]);

  const handleDropPhoto = useCallback(
    (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        const newFile = Object.assign(file, {
          preview: URL.createObjectURL(file),
        });
        setValue('photo', newFile, { shouldValidate: true });
      }
    },
    [setValue]
  );

  const handleRemovePhoto = useCallback(() => {
    setValue('photo', null, { shouldValidate: true });
  }, [setValue]);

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
      }
    }
  }, [open, data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    setLoading(true);

    const patientId = data?._id || data?.id;

    const formData = new FormData();
    formData.append('branch', formValues.branch);
    formData.append('name', formValues.name);
    formData.append('phone', formValues.phone);
    formData.append('clinicId', clinicId);

    if (formValues.email) formData.append('email', formValues.email);
    if (formValues.gender) formData.append('gender', formValues.gender);
    if (formValues.dateOfBirth) {
      formData.append('dateOfBirth', formatDateToISO(formValues.dateOfBirth));
    }
    if (formValues.maritalStatus) formData.append('maritalStatus', formValues.maritalStatus);
    if (formValues.nationalId) formData.append('nationalId', formValues.nationalId);
    if (formValues.address) formData.append('address', formValues.address);
    if (formValues.notes) formData.append('notes', formValues.notes);

    if (formValues.photo instanceof File || formValues.photo instanceof Blob) {
      formData.append('photo', formValues.photo);
    } else if (typeof formValues.photo === 'string' && formValues.photo) {
      formData.append('photo', formValues.photo);
    }

    if (data) {
      formData.append('_id', patientId);
    }

    (data
      ? PatientApiEndpoints.editPatient(formData)
      : PatientApiEndpoints.createPatient(formData)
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
    handleDropPhoto,
    handleRemovePhoto,
    onSubmit,
  };
}