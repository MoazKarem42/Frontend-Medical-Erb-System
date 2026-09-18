import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSnackbar } from 'notistack';
import i18next from 'i18next';
import dayjs from 'dayjs';

import { useTranslate } from 'src/locales';
import BranchApiEndpoints from 'src/services/branch/api';
import { useGetAllClinics } from 'src/services/clinic/queries';
import { queryClient } from 'src/utils/react-query';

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

export default function useBranchCreateEditPopup({ handleClose, open, data }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const { data: clinicsResponse } = useGetAllClinics(i18next.language, Boolean(open), {
    limit: 100,
  });

  const clinicOptions = useMemo(() => {
    if (!clinicsResponse?.data || !Array.isArray(clinicsResponse.data)) return [];
    return clinicsResponse.data.map((c) => ({
      value: c._id || c.id,
      label: c.name,
    }));
  }, [clinicsResponse]);

  const weekdayOptions = useMemo(
    () => [
      { value: 'saturday', label: t('branches.days.saturday') || 'Saturday' },
      { value: 'sunday', label: t('branches.days.sunday') || 'Sunday' },
      { value: 'monday', label: t('branches.days.monday') || 'Monday' },
      { value: 'tuesday', label: t('branches.days.tuesday') || 'Tuesday' },
      { value: 'wednesday', label: t('branches.days.wednesday') || 'Wednesday' },
      { value: 'thursday', label: t('branches.days.thursday') || 'Thursday' },
      { value: 'friday', label: t('branches.days.friday') || 'Friday' },
    ],
    [t]
  );

  const BranchSchema = useMemo(
    () =>
      Yup.object().shape({
        clinic: Yup.string().required(t('common.required_field')),
        name: Yup.string()
          .required(t('common.required_field'))
          .min(2, t('common.min_2_chars') || 'Must be at least 2 characters')
          .max(100, t('common.max_100_chars') || 'Must be at most 100 characters'),
        phone: Yup.string()
          .nullable()
          .notRequired()
          .test(
            'egyptian-phone',
            t('branches.form.phone_invalid') || 'Invalid Egyptian phone format',
            (value) => {
              if (!value) return true;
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
        address: Yup.string().nullable().notRequired(),
        workingDays: Yup.array().of(Yup.string()).nullable().notRequired(),
        workStartTime: Yup.mixed().nullable().notRequired(),
        workEndTime: Yup.mixed().nullable().notRequired(),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(BranchSchema),
    defaultValues: {
      clinic: '',
      name: '',
      phone: '',
      email: '',
      address: '',
      workingDays: [],
      workStartTime: null,
      workEndTime: null,
    },
  });

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = methods;

  useEffect(() => {
    if (open) {
      if (data && (data._id || data.id)) {
        const clinicVal =
          typeof data.clinic === 'object' && data.clinic !== null
            ? data.clinic._id || data.clinic.id
            : data.clinic || '';

        reset({
          clinic: clinicVal,
          name: data.name || '',
          phone: data.phone || '',
          email: data.email || '',
          address: data.address || '',
          workingDays: Array.isArray(data.workingDays) ? data.workingDays : [],
          workStartTime: parseTimeStringToDate(data.workStartTime),
          workEndTime: parseTimeStringToDate(data.workEndTime),
        });
      } else {
        reset({
          clinic: '',
          name: '',
          phone: '',
          email: '',
          address: '',
          workingDays: [],
          workStartTime: null,
          workEndTime: null,
        });
      }
    }
  }, [open, data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    setLoading(true);

    const branchId = data?._id || data?.id;

    const payload = {
      clinic: formValues.clinic,
      name: formValues.name,
      ...(formValues.phone ? { phone: formValues.phone } : {}),
      ...(formValues.email ? { email: formValues.email } : {}),
      ...(formValues.address ? { address: formValues.address } : {}),
      ...(formValues.workingDays && formValues.workingDays.length > 0
        ? { workingDays: formValues.workingDays }
        : { workingDays: [] }),
      ...(formValues.workStartTime ? { workStartTime: formatTime(formValues.workStartTime) } : {}),
      ...(formValues.workEndTime ? { workEndTime: formatTime(formValues.workEndTime) } : {}),
    };

    (data
      ? BranchApiEndpoints.editBranch({
          _id: branchId,
          ...payload,
        })
      : BranchApiEndpoints.createBranch(payload)
    )
      .then(() => {
        enqueueSnackbar(
          data
            ? t('branches.form.branch_updated_successfully')
            : t('branches.form.branch_created_successfully')
        );
        handleClose();
        queryClient.invalidateQueries({ queryKey: ['all-branches'] });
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
    clinicOptions,
    weekdayOptions,
    onSubmit,
  };
}

