import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import CircularProgress from '@mui/material/CircularProgress';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import AppointmentApiEndpoints from 'src/services/appointment/api';

import Status from 'src/components/status/Status';
import CustomPopover, { usePopover } from 'src/components/custom-popover';
import { usePermission } from 'src/hooks/use-permission';

export default function TypesDropdown({ row, onSuccess }) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const popover = usePopover();
  const [loading, setLoading] = useState(false);
  const { haveAccess } = usePermission('appointments');
  const canEdit = haveAccess('edit');

  const currentType = row?.type || 'consultation';

  const typeOptions = useMemo(
    () => [
      { value: 'consultation', label: t('appointments.type.consultation') || 'Consultation' },
      { value: 'follow_up', label: t('appointments.type.follow_up') || 'Follow-Up' },
      { value: 'treatment', label: t('appointments.type.treatment') || 'Treatment' },
      { value: 'procedure', label: t('appointments.type.procedure') || 'Procedure' },
      { value: 'emergency', label: t('appointments.type.emergency') || 'Emergency' },
      { value: 'other', label: t('appointments.type.other') || 'Other' },
    ],
    [t]
  );

  const handleSelectType = async (newType) => {
    if (newType === currentType) {
      popover.onClose();
      return;
    }

    try {
      setLoading(true);
      popover.onClose();
      const appointmentId = row._id || row.id;

      await AppointmentApiEndpoints.editAppointment({
        _id: appointmentId,
        type: newType,
      });

      enqueueSnackbar(t('appointments.toast.appointment_updated_toast'));
      queryClient.invalidateQueries({ queryKey: ['all-appointments'] });
      queryClient.invalidateQueries({ queryKey: ['appointment-details'] });

      if (onSuccess) {
        onSuccess(newType);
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
          status={currentType}
          statusLabel={t(`appointments.type.${currentType}`) || currentType}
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
          status={currentType}
          statusLabel={t(`appointments.type.${currentType}`) || currentType}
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
        {typeOptions.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === currentType}
            onClick={() => handleSelectType(option.value)}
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

TypesDropdown.propTypes = {
  row: PropTypes.object.isRequired,
  onSuccess: PropTypes.func,
};
