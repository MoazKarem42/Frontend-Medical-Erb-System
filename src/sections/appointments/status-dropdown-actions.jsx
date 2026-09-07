import { MenuItem } from '@mui/material';
import CustomPopover from 'src/components/custom-popover';
import { getAppointmentStatus } from 'src/utils';
import { usePermission } from '@/hooks/use-permission';
import { permissions } from '@/constants/permissions';
import { useTranslate } from '@/locales';
const StatusDropdownActions = ({ row, handleChangeStatus, popover }) => {
  const currentStatus = row?.status;

  const { t } = useTranslate();
  const APPOINTMENTS_STATUSES_OPTIONS = getAppointmentStatus(t);

  const filteredOptions = APPOINTMENTS_STATUSES_OPTIONS.filter(
    (option) => option.value !== currentStatus
  );

  const { haveAccess } = usePermission();
  const canChangeStatus =
    haveAccess(permissions.appointments.change) && haveAccess(permissions.appointments.reschedule);

  return (
    <>
      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ minWidth: 140 }}
      >
        {filteredOptions.map((option, index) => (
          <MenuItem
            disabled={!canChangeStatus}
            onClick={() => {
              popover.onClose();
              handleChangeStatus(row, option.value);
            }}
          >
            {option.label}
          </MenuItem>
        ))}
      </CustomPopover>
    </>
  );
};

export default StatusDropdownActions;
