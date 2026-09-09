import BranchCreateEditPopup from './branch-create-edit-popup';
import BranchDetailsInfoPopup from './branch-details-popup';
import BranchFilterPopup from './branch-filter-popup';

export default function BranchesPopups({ modal, closeModal, onFiltersChange, handleClearFilters }) {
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
      return <BranchCreateEditPopup {...commonProps} />;
    case 'filter':
      return <BranchFilterPopup {...commonProps} />;
    case 'details':
      return <BranchDetailsInfoPopup {...commonProps} />;
    default:
      return null;
  }
}
