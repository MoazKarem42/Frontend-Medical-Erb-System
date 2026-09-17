import { useState, useEffect, useCallback } from 'react';

// ----------------------------------------------------------------------

export function useReminderFilterPopup({
  open,
  filters,
  onApplyFilters,
  onResetFilters,
  handleClose,
}) {
  const [localFilters, setLocalFilters] = useState({
    type: '',
    status: '',
    branch: '',
    doctor: '',
    startDate: '',
    endDate: '',
  });

  useEffect(() => {
    if (open) {
      setLocalFilters({
        type: filters?.type || '',
        status: filters?.status || '',
        branch: filters?.branch || '',
        doctor: filters?.doctor || '',
        startDate: filters?.startDate || '',
        endDate: filters?.endDate || '',
      });
    }
  }, [open, filters]);

  const handleChange = useCallback((field, value) => {
    setLocalFilters((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleApply = () => {
    onApplyFilters(localFilters);
    handleClose();
  };

  const handleReset = () => {
    const emptyFilters = {
      type: '',
      status: '',
      branch: '',
      doctor: '',
      startDate: '',
      endDate: '',
    };
    setLocalFilters(emptyFilters);
    onResetFilters();
    handleClose();
  };

  return {
    localFilters,
    handleChange,
    handleApply,
    handleReset,
  };
}
