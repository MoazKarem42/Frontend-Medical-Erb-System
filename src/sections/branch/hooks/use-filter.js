import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

export function useBranchFilterPopup({ data, onFiltersChange, handleClearFilters, handleClose, open }) {
  const [loading] = useState(false);

  const methods = useForm({
    defaultValues: {
      isActive: data?.isActive || '',
    },
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    reset({
      isActive: data?.isActive || '',
    });
  }, [data, reset]);

  const onSubmit = handleSubmit((formValues) => {
    const formattedFilters = {};
    if (formValues.isActive) formattedFilters.isActive = formValues.isActive;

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
