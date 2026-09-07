// user popups
import ChangeUerPasswordPopup from './change-user-password-popup';
import UserCreateEditPopup from './user-create-edit-popup';
import UserDetailsInfoPopup from './user-details-popup';
import UserPermissionsPopup from './user-permissions-popup';

export default function UsersPopups({ modal, closeModal, onEdit }) {
  if (!modal.type) return null;

  const commonProps = {
    open: true,
    data: modal.data,
    handleClose: closeModal,
  };

  switch (modal.type) {
    case 'edit':
      return <UserCreateEditPopup {...commonProps} />;
    case 'assign-groups':
      return <UserCreateEditPopup {...commonProps} groupsOnly />;
    case 'password':
      return <ChangeUerPasswordPopup {...commonProps} />;
    case 'details':
      return <UserDetailsInfoPopup {...commonProps} onEdit={onEdit} />;
    case 'permissions':
      return <UserPermissionsPopup {...commonProps} />;
    default:
      return null;
  }
}
