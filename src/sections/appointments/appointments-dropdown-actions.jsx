// MUI Components
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
// Hooks
import { usePermission } from '@/hooks/use-permission';
import { useResendUtilityConfirmationMutation } from '@/services/appointments/queries';
//  Components
import CustomPopover from 'src/components/custom-popover';
import Iconify from 'src/components/iconify';
import { permissions } from '@/constants/permissions';
import { mainCardStyle } from 'src/shared';
import { useTranslate } from '@/locales';
const AppointmentsDropdownActions = ({
  row,
  onEditClicked,
  onViewDetailsClicked,
  onCancelClicked,
  anchorEl,
  mousePos,
  handleIconClick,
  handleClose,
}) => {
  const { status } = row;
  const { t } = useTranslate();
  const open = Boolean(anchorEl) || Boolean(mousePos);

  const { haveAccess } = usePermission();

  const canEditAppointment =
    haveAccess(permissions.appointments.change) && haveAccess(permissions.appointments.reschedule);

  const canViewDetails =
    haveAccess(permissions.appointments.viewOwn) ||
    haveAccess(permissions.appointments.viewOrg) ||
    haveAccess(permissions.appointments.viewGroup);

  const canCancelAppointment = haveAccess(permissions.appointments.delete);

  const canResendConfirmation = haveAccess(permissions.appointments.change);

  const resendConfirmationMutation = useResendUtilityConfirmationMutation();
  const isResendingThisRow =
    resendConfirmationMutation.isPending && resendConfirmationMutation.variables === row?.id;

  const handleResendConfirmation = () => {
    if (!row?.id || resendConfirmationMutation.isPending) return;

    resendConfirmationMutation.mutate(row.id, {
      onSettled: () => handleClose(),
    });
  };

  return (
    <>
      <IconButton
        color={open ? 'primary' : 'default'}
        onClick={handleIconClick}
        sx={{
          ...mainCardStyle,
          height: 22,
          width: 22,
          padding: '4px',
        }}
      >
        <Iconify icon="eva:more-vertical-fill" />
      </IconButton>

      <CustomPopover
        open={open}
        onClose={handleClose}
        anchorEl={anchorEl}
        anchorReference={mousePos ? 'anchorPosition' : 'anchorEl'}
        anchorPosition={mousePos ? { top: mousePos.mouseY, left: mousePos.mouseX } : undefined}
        arrow="right-top"
        PaperProps={{
          sx: { minWidth: 140 },
        }}
      >
        {canViewDetails && (
          <MenuItem
            onClick={() => {
              onViewDetailsClicked(row);
              handleClose();
            }}
          >
            {t('appointments.actions.view_details')}
          </MenuItem>
        )}

        {canEditAppointment && (
          <MenuItem
            onClick={() => {
              onEditClicked(row);
              handleClose();
            }}
          >
            {t('appointments.actions.edit')}
          </MenuItem>
        )}

        {status !== 'cancelled' && canResendConfirmation && (
          <MenuItem
            onClick={handleResendConfirmation}
            disabled={resendConfirmationMutation.isPending}
          >
            {t('appointments.actions.resend_confirm')}
          </MenuItem>
        )}

        {status !== 'cancelled' && canResendConfirmation && (
          <MenuItem onClick={handleResendConfirmation} disabled={resendConfirmationMutation.isPending}>
            Resend confirmation
          </MenuItem>
        )}

        {status !== 'cancelled' && canCancelAppointment && (
          <MenuItem
            onClick={() => {
              onCancelClicked(row);
              handleClose();
            }}
          >
            {t('appointments.actions.cancel')}
          </MenuItem>
        )}
      </CustomPopover>
    </>
  );
};

export default AppointmentsDropdownActions;
