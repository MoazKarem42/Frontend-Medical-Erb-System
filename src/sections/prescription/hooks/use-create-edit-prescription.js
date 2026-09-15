import dayjs from 'dayjs';
import * as Yup from 'yup';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, useFieldArray } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import { useGetAllDoctors } from 'src/services/doctor/queries';
import { useGetAllBranches } from 'src/services/branch/queries';
import { useGetAllPatients } from 'src/services/patient/queries';
import PrescriptionApiEndpoints from 'src/services/prescription/api';

export default function useCreateEditPrescription({ handleClose, open, data, id }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const { data: branchesResponse } = useGetAllBranches(i18next.language, Boolean(open), {
    limit: 10,
  });

  const { data: doctorsResponse } = useGetAllDoctors(i18next.language, Boolean(open), {
    limit: 10,
  });

  const { data: patientsResponse } = useGetAllPatients(i18next.language, Boolean(open), {
    limit: 10,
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

  const PrescriptionSchema = useMemo(
    () =>
      Yup.object().shape({
        patient: Yup.string().required(t('common.required_field')),
        doctor: Yup.string().required(t('common.required_field')),
        branch: Yup.string().required(t('common.required_field')),
        prescriptionDate: Yup.mixed().nullable().notRequired(),
        medicines: Yup.array()
          .of(
            Yup.object().shape({
              medicineName: Yup.string()
                .trim()
                .required(t('prescriptions.form.medicine_name_required') || 'Medicine name is required'),
              timesPerDay: Yup.number()
                .typeError(t('common.invalid_number') || 'Invalid number')
                .integer()
                .min(1, t('prescriptions.form.times_per_day_min') || 'Times per day must be at least 1')
                .required(t('common.required_field')),
            })
          )
          .min(1, t('prescriptions.form.at_least_one_medicine') || 'At least one medicine is required')
          .required(t('common.required_field')),
      }),
    [t]
  );

  const methods = useForm({
    resolver: yupResolver(PrescriptionSchema),
    defaultValues: {
      patient: id || '', // استخدام الـ id القادم من البارامترز لو وجد كقيمة افتراضية للمريض (يمكنك تعديل الحقل حسب رغبتك)
      doctor: '',
      branch: '',
      prescriptionDate: new Date(),
      medicines: [{ medicineName: '', timesPerDay: 1 }],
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

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'medicines',
  });

  const watchedDoctor = watch('doctor');

  // Auto-fill branch when doctor is selected
  useEffect(() => {
    if (!watchedDoctor || !doctorsResponse?.data) return;

    const selectedDoc = doctorsResponse.data.find(
      (d) => (d._id || d.id) === watchedDoctor
    );

    if (selectedDoc?.branch) {
      const currentBranch = methods.getValues('branch');
      if (!currentBranch) {
        const docBranchId =
          typeof selectedDoc.branch === 'object'
            ? selectedDoc.branch._id || selectedDoc.branch.id
            : selectedDoc.branch;
        setValue('branch', docBranchId, { shouldValidate: true });
      }
    }
  }, [watchedDoctor, doctorsResponse, methods, setValue]);

  // Reset form when modal opens or data/id changes
  useEffect(() => {
    if (open) {
      if (data && (data._id || data.id)) {
        const patientVal =
          typeof data.patient === 'object' && data.patient !== null
            ? data.patient._id || data.patient.id
            : data.patient || id || ''; // لو مش موجودة في الـ data يرجع الـ id القادم من الـ props

        const doctorVal =
          typeof data.doctor === 'object' && data.doctor !== null
            ? data.doctor._id || data.doctor.id
            : data.doctor || '';

        const branchVal =
          typeof data.branch === 'object' && data.branch !== null
            ? data.branch._id || data.branch.id
            : data.branch || '';

        const dateVal = data.prescriptionDate
          ? dayjs(data.prescriptionDate).toDate()
          : data.createdAt
          ? dayjs(data.createdAt).toDate()
          : new Date();

        const medicinesVal =
          Array.isArray(data.medicines) && data.medicines.length > 0
            ? data.medicines.map((m) => ({
                medicineName: m.medicineName || '',
                timesPerDay: m.timesPerDay || 1,
              }))
            : [{ medicineName: '', timesPerDay: 1 }];

        reset({
          patient: patientVal,
          doctor: doctorVal,
          branch: branchVal,
          prescriptionDate: dateVal,
          medicines: medicinesVal,
        });
      } else {
        reset({
          patient: id || '', // لو بنعمل إنشاء جديد وكان فيه id مبعوث من الـ props (مثل id مريض في صفحته الخاصة)
          doctor: '',
          branch: '',
          prescriptionDate: new Date(),
          medicines: [{ medicineName: '', timesPerDay: 1 }],
        });
      }
    }
  }, [open, data, id, reset]);

  const handleAddMedicine = () => {
    append({ medicineName: '', timesPerDay: 1 });
  };

  const handleRemoveMedicine = (index) => {
    if (fields.length > 1) {
      remove(index);
    }
  };

  const onSubmit = handleSubmit((formValues) => {
    setLoading(true);

    const prescriptionId = data?._id || data?.id;

    const payload = {
      patient: formValues.patient,
      doctor: formValues.doctor,
      branch: formValues.branch,
      prescriptionDate: formValues.prescriptionDate
        ? dayjs(formValues.prescriptionDate).toISOString()
        : undefined,
      medicines: formValues.medicines.map((m) => ({
        medicineName: m.medicineName.trim(),
        timesPerDay: Number(m.timesPerDay) || 1,
      })),
    };

    if (data) {
      payload._id = prescriptionId;
    }

    const action = data
      ? PrescriptionApiEndpoints.editPrescription(payload)
      : PrescriptionApiEndpoints.createPrescription(payload);

    action
      .then(() => {
        enqueueSnackbar(
          data
            ? t('prescriptions.form.prescription_updated_successfully')
            : t('prescriptions.form.prescription_created_successfully')
        );
        handleClose();
        queryClient.invalidateQueries({ queryKey: ['all-prescriptions'] });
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
    fields,
    branchOptions,
    doctorOptions,
    patientOptions,
    handleAddMedicine,
    handleRemoveMedicine,
    onSubmit,
  };
}