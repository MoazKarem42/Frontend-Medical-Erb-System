import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import i18next from 'i18next';

import { useGetAllClinics } from 'src/services/clinic/queries';

export function useBranchFilterPopup({ data, onFiltersChange, handleClearFilters, handleClose, open }) {
  const [loading] = useState(false);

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

  const methods = useForm({
    defaultValues: {
      clinic: data?.clinic || '',
    },
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    reset({
      clinic: data?.clinic || '',
    });
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const formattedFilters = {};
    if (formValues.clinic) formattedFilters.clinic = formValues.clinic;

    onFiltersChange(formattedFilters);
    handleClose();
  });

  const handleClearAllClick = () => {
    handleClearFilters();
    reset({
      clinic: '',
    });
    handleClose();
  };

  return {
    loading,
    methods,
    clinicOptions,
    onSubmit,
    handleClearAllClick,
  };
}
