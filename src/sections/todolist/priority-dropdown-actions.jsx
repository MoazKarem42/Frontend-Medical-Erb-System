// Import from MUI
import MenuItem from '@mui/material/MenuItem';
// Import from components
import { permissions } from '@/constants/permissions';
import { usePermission } from '@/hooks/use-permission';
import CustomPopover from 'src/components/custom-popover';
import { getTodoListPriority } from 'src/utils';
import { useTranslate } from '@/locales';

const PriorityDropdownActions = ({ row, handleChangePriority, popover }) => {
  const { t } = useTranslate();
  const TODO_LIST_PRIORITIES_OPTIONS = getTodoListPriority(t);

  const currentPriority = row?.priority;
  const filteredOptions = TODO_LIST_PRIORITIES_OPTIONS.filter(
    (option) => option.value !== currentPriority
  );

  const { haveAccess } = usePermission();
  const canChangePriority = haveAccess(permissions.tasks.change);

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
            disabled={!canChangePriority}
            onClick={() => {
              popover.onClose();
              handleChangePriority(row, option.value);
            }}
          >
            {option.label}
          </MenuItem>
        ))}
      </CustomPopover>
    </>
  );
};

export default PriorityDropdownActions;
