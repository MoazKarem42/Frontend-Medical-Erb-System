// user popups
import ChangeUerPasswordPopup from './change-user-password-popup';
import UserCreateEditPopup from './user-create-edit-popup';
import UserDetailsInfoPopup from './user-details-popup';
import UserFilterPopup from './user-filter-popup';

export default function UsersPopups({ modal, closeModal, onFiltersChange, handleClearFilters }) {
  if (!modal.type) return null;

  const commonProps = {
    open: true,
    data: modal.data,
    handleClose: closeModal,
    onFiltersChange,
    handleClearFilters,
  };

  switch (modal.type) {
    case 'edit':
    case 'create':
      return <UserCreateEditPopup {...commonProps} />;
    case 'password':
      return <ChangeUerPasswordPopup {...commonProps} />;
    case 'filter':
      return <UserFilterPopup {...commonProps} />;
    case 'details':
      return <UserDetailsInfoPopup {...commonProps} />;
    default:
      return null;
  }
}
