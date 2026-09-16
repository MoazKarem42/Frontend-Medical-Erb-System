import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';

import { useTranslate } from 'src/locales';

import PopupModal from 'src/components/base-popup-modal/popup-modal';

// ----------------------------------------------------------------------

export default function ReminderFilterPopup({
  open,
  handleClose,
  filters,
  onApplyFilters,
  onResetFilters,
  branchOptions = [],
  doctorOptions = [],
}) {
  const { t } = useTranslate();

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

  return (
    <PopupModal
      open={open}
      handleClose={handleClose}
      title={t('common.filter') || 'Filter Reminders'}
      width="small"
    >
      <Stack spacing={2.5}>
        {/* Type Filter */}
        <TextField
          select
          fullWidth
          label={t('reminders.form.type') || 'Type'}
          value={localFilters.type}
          onChange={(e) => handleChange('type', e.target.value)}
        >
          <MenuItem value="">{t('common.all') || 'All Types'}</MenuItem>
          <MenuItem value="appointment">{t('reminders.types.appointment') || 'Appointment'}</MenuItem>
          <MenuItem value="follow_up">{t('reminders.types.follow_up') || 'Follow-up'}</MenuItem>
          <MenuItem value="custom">{t('reminders.types.custom') || 'Custom'}</MenuItem>
        </TextField>

        {/* Status Filter */}
        <TextField
          select
          fullWidth
          label={t('common.status') || 'Status'}
          value={localFilters.status}
          onChange={(e) => handleChange('status', e.target.value)}
        >
          <MenuItem value="">{t('common.all') || 'All Statuses'}</MenuItem>
          <MenuItem value="pending">{t('reminders.status.pending') || 'Pending'}</MenuItem>
          <MenuItem value="sent">{t('reminders.status.sent') || 'Sent'}</MenuItem>
          <MenuItem value="cancelled">{t('reminders.status.cancelled') || 'Cancelled'}</MenuItem>
        </TextField>

        {/* Branch Filter */}
        {branchOptions.length > 0 && (
          <TextField
            select
            fullWidth
            label={t('reminders.form.branch') || 'Branch'}
            value={localFilters.branch}
            onChange={(e) => handleChange('branch', e.target.value)}
          >
            <MenuItem value="">{t('common.all') || 'All Branches'}</MenuItem>
            {branchOptions.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </TextField>
        )}

        {/* Doctor Filter */}
        {doctorOptions.length > 0 && (
          <TextField
            select
            fullWidth
            label={t('reminders.form.doctor') || 'Doctor'}
            value={localFilters.doctor}
            onChange={(e) => handleChange('doctor', e.target.value)}
          >
            <MenuItem value="">{t('common.all') || 'All Doctors'}</MenuItem>
            {doctorOptions.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </TextField>
        )}

        {/* Date Range */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            type="date"
            fullWidth
            label={t('common.start_date') || 'Start Date'}
            value={localFilters.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
            InputLabelProps={{ shrink: true }}
          />

          <TextField
            type="date"
            fullWidth
            label={t('common.end_date') || 'End Date'}
            value={localFilters.endDate}
            onChange={(e) => handleChange('endDate', e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
        </Stack>

        {/* Actions */}
        <Stack direction="row" spacing={1.5} justifyContent="flex-end" pt={1}>
          <Button variant="outlined" color="inherit" onClick={handleReset}>
            {t('common.reset') || 'Reset'}
          </Button>

          <Button variant="contained" color="primary" onClick={handleApply}>
            {t('common.apply') || 'Apply Filters'}
          </Button>
        </Stack>
      </Stack>
    </PopupModal>
  );
}

ReminderFilterPopup.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  filters: PropTypes.object.isRequired,
  onApplyFilters: PropTypes.func.isRequired,
  onResetFilters: PropTypes.func.isRequired,
  branchOptions: PropTypes.array,
  doctorOptions: PropTypes.array,
};
