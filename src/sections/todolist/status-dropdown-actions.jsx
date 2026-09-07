// Import from MUI
import MenuItem from '@mui/material/MenuItem';
// Import from Components
import CustomPopover from 'src/components/custom-popover';
import { usePermission } from '@/hooks/use-permission';
import { permissions } from '@/constants/permissions';
import { getTodoListStatus } from 'src/utils';
import { useTranslate } from '@/locales';

const StatusDropdownActions = ({ row, handleChangeStatus, popover }) => {
  const { t } = useTranslate();
  const TODO_LIST_STATUS_OPTIONS = getTodoListStatus(t);

  const currentStatus = row?.status;
  const filteredOptions = TODO_LIST_STATUS_OPTIONS.filter(
    (option) => option.value !== currentStatus
  );

  const { haveAccess } = usePermission();

  const canChangeStatus =
    haveAccess(permissions.tasks.changeStatus) && haveAccess(permissions.tasks.change);

  return (
    <CustomPopover
      open={popover.open}
      onClose={popover.onClose}
      arrow="right-top"
      sx={{ minWidth: 140 }}
    >
      {filteredOptions.map((option, index) => (
        <MenuItem
          disabled={!canChangeStatus}
          key={index}
          onClick={() => {
            popover.onClose();
            handleChangeStatus(row, option.value);
          }}
        >
          {option.label}
        </MenuItem>
      ))}
    </CustomPopover>
  );
};

export default StatusDropdownActions;
