import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

import { useTranslate } from 'src/locales';
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import { RHFSelect } from 'src/components/hook-form';

import { useReminderFilterPopup } from './hooks/use-filter';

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

  const { localFilters, handleChange, handleApply, handleReset } = useReminderFilterPopup({
    open,
    filters,
    onApplyFilters,
    onResetFilters,
    handleClose,
  });

  // ==================== Options Data (Above JSX) ====================
  const TYPE_OPTIONS = [
    { value: '', label: t('common.all') || 'All Types' },
    { value: 'appointment', label: t('reminders.types.appointment') || 'Appointment' },
    { value: 'follow_up', label: t('reminders.types.follow_up') || 'Follow-up' },
    { value: 'custom', label: t('reminders.types.custom') || 'Custom' },
  ];

  const STATUS_OPTIONS = [
    { value: '', label: t('common.all') || 'All Statuses' },
    { value: 'pending', label: t('reminders.status.pending') || 'Pending' },
    { value: 'sent', label: t('reminders.status.sent') || 'Sent' },
    { value: 'cancelled', label: t('reminders.status.cancelled') || 'Cancelled' },
  ];

  const formattedBranchOptions = [
    { value: '', label: t('common.all') || 'All Branches' },
    ...branchOptions.map((opt) => ({
      value: opt.value || opt._id,
      label: opt.label || opt.name,
    })),
  ];

  const formattedDoctorOptions = [
    { value: '', label: t('common.all') || 'All Doctors' },
    ...doctorOptions.map((item) => ({
      value: item.value || item._id,
      label: item.label || item.name + (item.specialty ? ` (${item.specialty})` : ''),
    })),
  ];
  // ==================================================================

  return (
    <PopupModal
      open={open}
      handleClose={handleClose}
      title={t('common.filter') || 'Filter Reminders'}
      width="large"
    >
      <Stack spacing={2.5}>
        {/* Type Filter */}
        <RHFSelect
          fullWidth
          name="type"
          label={t('reminders.form.type') || 'Type'}
          options={TYPE_OPTIONS}
        />

        {/* Status Filter */}
        <RHFSelect
          fullWidth
          name="status"
          label={t('common.status') || 'Status'}
          options={STATUS_OPTIONS}
        />

        {/* Branch Filter */}
        {branchOptions.length > 0 && (
          <RHFSelect
            fullWidth
            name="branch"
            label={t('reminders.form.branch') || 'Branch'}
            options={formattedBranchOptions}
          />
        )}

        {/* Doctor Filter */}
        {doctorOptions.length > 0 && (
          <RHFSelect
            fullWidth
            name="doctor"
            label={t('reminders.form.doctor') || 'Doctor'}
            options={formattedDoctorOptions}
          />
        )}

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
