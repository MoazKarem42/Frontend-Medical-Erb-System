import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

export function useUserFilterPopup({ data, onFiltersChange, handleClearFilters, handleClose }) {
  const [loading] = useState(false);

  const methods = useForm({
    defaultValues: {
      role: data?.role || '',
      isActive: data?.isActive !== undefined ? String(data.isActive) : '',
    },
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    reset({
      role: data?.role || '',
      isActive: data?.isActive !== undefined ? String(data.isActive) : '',
    });
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const formattedFilters = {};
    if (formValues.role) formattedFilters.role = formValues.role;
    if (formValues.isActive !== '') formattedFilters.isActive = formValues.isActive === 'true';

    onFiltersChange(formattedFilters);
    handleClose();
  });

  const handleClearAllClick = () => {
    handleClearFilters();
    reset({
      role: '',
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
