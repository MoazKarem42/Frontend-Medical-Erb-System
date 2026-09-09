import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

export function useClinicFilterPopup({ data, onFiltersChange, handleClearFilters, handleClose }) {
  const [loading] = useState(false);

  const methods = useForm({
    defaultValues: {
      isActive: data?.isActive !== undefined ? String(data.isActive) : '',
    },
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    reset({
      isActive: data?.isActive !== undefined ? String(data.isActive) : '',
    });
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const formattedFilters = {};
    if (formValues.isActive !== '') formattedFilters.isActive = formValues.isActive === 'true';

    onFiltersChange(formattedFilters);
    handleClose();
  });

  const handleClearAllClick = () => {
    handleClearFilters();
    reset({
      isActive: '',
    });
    handleClose();
  };

  return {
    loading,
    methods,
    onSubmit,
    handleClearAllClick,
  };
}
