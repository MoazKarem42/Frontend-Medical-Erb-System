import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import CircularProgress from '@mui/material/CircularProgress';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import AppointmentApiEndpoints from 'src/services/appointment/api';

import { usePermission } from '@/hooks/use-permission';

import Status from 'src/components/status/Status';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

export default function StatusDropdownAction({ row, onSuccess }) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const popover = usePopover();
  const [loading, setLoading] = useState(false);
  const { haveAccess } = usePermission('appointments');
  const canEdit = haveAccess('edit');

  const currentStatus = row?.status || 'scheduled';

  const statusOptions = useMemo(
    () => [
      { value: 'scheduled', label: t('appointments.status.scheduled') || 'Scheduled' },
      { value: 'confirmed', label: t('appointments.status.confirmed') || 'Confirmed' },
      { value: 'checked_in', label: t('appointments.status.checked_in') || 'Checked In' },
      { value: 'in_progress', label: t('appointments.status.in_progress') || 'In Progress' },
      { value: 'completed', label: t('appointments.status.completed') || 'Completed' },
      { value: 'cancelled', label: t('appointments.status.cancelled') || 'Cancelled' },
      { value: 'no_show', label: t('appointments.status.no_show') || 'No Show' },
    ],
    [t]
  );

  const handleSelectStatus = async (newStatus) => {
    if (newStatus === currentStatus) {
      popover.onClose();
      return;
    }

    try {
      setLoading(true);
      popover.onClose();
      const appointmentId = row._id || row.id;

      await AppointmentApiEndpoints.editAppointment({
        _id: appointmentId,
        status: newStatus,
      });

      enqueueSnackbar(t('appointments.toast.appointment_updated_toast'));
      queryClient.invalidateQueries({ queryKey: ['all-appointments'] });
      queryClient.invalidateQueries({ queryKey: ['appointment-details'] });
      queryClient.invalidateQueries({ queryKey: ['appointment-summary'] });

      if (onSuccess) {
        onSuccess(newStatus);
      }
    } catch (error) {
      const errorMsg = error?.response?.data?.message || error?.message || t('common.toast_err');
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (!canEdit) {
    return (
      <Box sx={{ display: 'inline-flex', alignItems: 'center' }}>
        <Status
          status={currentStatus}
          statusLabel={t(`appointments.status.${currentStatus}`) || currentStatus}
        />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', position: 'relative' }}>
      {loading ? (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            px: 1,
            py: 0.25,
          }}
        >
          <CircularProgress size={16} color="inherit" />
        </Box>
      ) : (
        <Status
          status={currentStatus}
          statusLabel={t(`appointments.status.${currentStatus}`) || currentStatus}
          isDropdown
          onClick={popover.onOpen}
        />
      )}

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="top-center"
        sx={{ p: 0.5, minWidth: 150 }}
      >
        {statusOptions.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === currentStatus}
            onClick={() => handleSelectStatus(option.value)}
            sx={{
              py: 0.75,
              px: 1,
              borderRadius: 0.75,
              display: 'flex',
              alignItems: 'center',
            }}
          >
          {option.label}
          </MenuItem>
        ))}
      </CustomPopover>
    </Box>
  );
}

StatusDropdownAction.propTypes = {
  row: PropTypes.object.isRequired,
  onSuccess: PropTypes.func,
};
