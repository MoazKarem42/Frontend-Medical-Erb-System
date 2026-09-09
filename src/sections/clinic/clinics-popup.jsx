// clinic popups
import ClinicCreateEditPopup from './clinic-create-edit-popup';
import ClinicDetailsInfoPopup from './clinic-details-popup';
import ClinicFilterPopup from './clinic-filter-popup';

export default function ClinicsPopups({ modal, closeModal, onFiltersChange, handleClearFilters }) {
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
      return <ClinicCreateEditPopup {...commonProps} />;
    case 'filter':
      return <ClinicFilterPopup {...commonProps} />;
    case 'details':
      return <ClinicDetailsInfoPopup {...commonProps} />;
    default:
      return null;
  }
}
