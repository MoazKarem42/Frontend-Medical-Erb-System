import dayjs from 'dayjs';
import * as Yup from 'yup';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import { useBoolean } from 'src/hooks/use-boolean';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import DoctorApiEndpoints from 'src/services/doctor/api';
import { useGetAllBranches } from 'src/services/branch/queries';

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
    if (/^\d{2}:\d{2}/.test(time)) return time.substring(0, 5);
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

export default function useDoctorCreateEditPopup({ handleClose, open, data }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const password = useBoolean();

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

  const weekdayOptions = useMemo(
    () => [
      { value: 'saturday', label: t('doctors.days.saturday') || 'Saturday' },
      { value: 'sunday', label: t('doctors.days.sunday') || 'Sunday' },
      { value: 'monday', label: t('doctors.days.monday') || 'Monday' },
      { value: 'tuesday', label: t('doctors.days.tuesday') || 'Tuesday' },
      { value: 'wednesday', label: t('doctors.days.wednesday') || 'Wednesday' },
      { value: 'thursday', label: t('doctors.days.thursday') || 'Thursday' },
      { value: 'friday', label: t('doctors.days.friday') || 'Friday' },
    ],
    [t]
  );

  const genderOptions = useMemo(
    () => [
      { value: 'male', label: t('doctors.form.male') || 'Male' },
      { value: 'female', label: t('doctors.form.female') || 'Female' },
    ],
    [t]
  );

  const DoctorSchema = useMemo(
    () =>
      Yup.object().shape({
        branch: Yup.string().required(t('common.required_field')),
        name: Yup.string()
          .required(t('common.required_field'))
          .min(2, t('common.min_2_chars') || 'Must be at least 2 characters')
          .max(100, t('common.max_100_chars') || 'Must be at most 100 characters'),
        specialty: Yup.string().required(t('common.required_field')),
        email: Yup.string()
          .nullable()
          .notRequired()
          .test('email-validation', function validateDoctorEmail(value) {
            const { createLoginAccount } = this.parent;
            if (createLoginAccount && !value) {
              return this.createError({
                message:
                  t('doctors.form.email_required_for_account') ||
                  'Email is required when creating an account',
              });
            }
            if (value && !Yup.string().email().isValidSync(value)) {
              return this.createError({
                message: t('common.email_invalid') || 'Invalid email format',
              });
            }
            return true;
          }),
        phone: Yup.string()
          .nullable()
          .notRequired()
          .test(
            'egyptian-phone',
            t('doctors.form.phone_invalid') || 'Invalid Egyptian phone format',
            (value) => {
              if (!value) return true;
              return /^01[0125][0-9]{8}$/.test(value);
            }
          ),
        qualification: Yup.string().nullable().notRequired(),
        licenseNumber: Yup.string().nullable().notRequired(),
        gender: Yup.string().nullable().notRequired(),
        dateOfBirth: Yup.mixed().nullable().notRequired(),
        address: Yup.string().nullable().notRequired(),
        bio: Yup.string()
          .nullable()
          .notRequired()
          .max(1000, t('common.max_1000_chars') || 'Must be at most 1000 characters'),
        consultationFee: Yup.number()
          .nullable()
          .transform((value, originalValue) =>
            originalValue === '' || originalValue === null ? 0 : value
          )
          .min(0, t('common.min_0') || 'Must be greater than or equal to 0'),
        followUpFee: Yup.number()
          .nullable()
          .transform((value, originalValue) =>
            originalValue === '' || originalValue === null ? 0 : value
          )
          .min(0, t('common.min_0') || 'Must be greater than or equal to 0'),
        workingDays: Yup.array().of(Yup.string()).nullable().notRequired(),
        workStartTime: Yup.mixed().nullable().notRequired(),
        workEndTime: Yup.mixed().nullable().notRequired(),
        isActive: Yup.boolean().default(true),
        createLoginAccount: Yup.boolean().default(false),
        password: Yup.string()
          .nullable()
          .notRequired()
          .test('password-validation', function validateDoctorPassword(value) {
            const { createLoginAccount } = this.parent;
            if (createLoginAccount) {
              if (!value) {
                return this.createError({
                  message:
                    t('doctors.form.password_required_for_account') ||
                    'Password is required when creating an account',
                });
              }
              if (value.length < 6) {
                return this.createError({
                  message:
                    t('doctors.form.password_min_6') || 'Password must be at least 6 characters',
                });
              }
            }
            return true;
          }),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(DoctorSchema),
    defaultValues: {
      branch: '',
      name: '',
      specialty: '',
      email: '',
      phone: '',
      qualification: '',
      licenseNumber: '',
      gender: '',
      dateOfBirth: null,
      address: '',
      bio: '',
      consultationFee: 0,
      followUpFee: 0,
      workingDays: [],
      workStartTime: null,
      workEndTime: null,
      isActive: true,
      createLoginAccount: false,
      password: '',
    },
  });

  const {
    handleSubmit,
    reset,
    watch,
    control,
    formState: { errors },
  } = methods;

  const createLoginAccountValue = watch('createLoginAccount');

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
          specialty: data.specialty || '',
          email: data.email || '',
          phone: data.phone || '',
          qualification: data.qualification || '',
          licenseNumber: data.licenseNumber || '',
          gender: data.gender || '',
          dateOfBirth: data.dateOfBirth ? dayjs(data.dateOfBirth).toDate() : null,
          address: data.address || '',
          bio: data.bio || '',
          consultationFee: data.consultationFee ?? 0,
          followUpFee: data.followUpFee ?? 0,
          workingDays: Array.isArray(data.workingDays) ? data.workingDays : [],
          workStartTime: parseTimeStringToDate(data.workStartTime),
          workEndTime: parseTimeStringToDate(data.workEndTime),
          isActive: data.isActive !== undefined ? data.isActive : true,
          createLoginAccount: false,
          password: '',
        });
      } else {
        reset({
          branch: '',
          name: '',
          specialty: '',
          email: '',
          phone: '',
          qualification: '',
          licenseNumber: '',
          gender: '',
          dateOfBirth: null,
          address: '',
          bio: '',
          consultationFee: 0,
          followUpFee: 0,
          workingDays: [],
          workStartTime: null,
          workEndTime: null,
          isActive: true,
          createLoginAccount: false,
          password: '',
        });
      }
    }
  }, [open, data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    setLoading(true);

    const doctorId = data?._id || data?.id;

    const payload = {
      branch: formValues.branch,
      name: formValues.name,
      specialty: formValues.specialty,
      ...(formValues.email ? { email: formValues.email } : {}),
      ...(formValues.phone ? { phone: formValues.phone } : {}),
      ...(formValues.qualification ? { qualification: formValues.qualification } : {}),
      ...(formValues.licenseNumber ? { licenseNumber: formValues.licenseNumber } : {}),
      ...(formValues.gender ? { gender: formValues.gender } : {}),
      ...(formValues.dateOfBirth ? { dateOfBirth: formatDateToISO(formValues.dateOfBirth) } : {}),
      ...(formValues.address ? { address: formValues.address } : {}),
      ...(formValues.bio ? { bio: formValues.bio } : {}),
      consultationFee: Number(formValues.consultationFee) || 0,
      followUpFee: Number(formValues.followUpFee) || 0,
      ...(formValues.workingDays && formValues.workingDays.length > 0
        ? { workingDays: formValues.workingDays }
        : { workingDays: [] }),
      ...(formValues.workStartTime ? { workStartTime: formatTime(formValues.workStartTime) } : {}),
      ...(formValues.workEndTime ? { workEndTime: formatTime(formValues.workEndTime) } : {}),
      ...(formValues.isActive !== undefined ? { isActive: formValues.isActive } : {}),
      ...(!data && formValues.createLoginAccount
        ? {
            createLoginAccount: true,
            password: formValues.password,
          }
        : {}),
    };

    (data
      ? DoctorApiEndpoints.editDoctor({
          _id: doctorId,
          ...payload,
        })
      : DoctorApiEndpoints.createDoctor(payload)
    )
      .then(() => {
        enqueueSnackbar(
          data
            ? t('doctors.form.doctor_updated_successfully')
            : t('doctors.form.doctor_created_successfully')
        );
        handleClose();
        queryClient.invalidateQueries({ queryKey: ['all-doctors'] });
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
    weekdayOptions,
    genderOptions,
    password,
    createLoginAccountValue,
    onSubmit,
  };
}
