import PropTypes from 'prop-types';

import DoctorFilterPopup from './doctor-filter-popup';
import DoctorDetailsInfoPopup from './doctor-details-popup';
import DoctorCreateEditPopup from './doctor-create-edit-popup';

export default function DoctorsPopups({ modal, closeModal, onFiltersChange, handleClearFilters }) {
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
      return <DoctorCreateEditPopup {...commonProps} />;
    case 'filter':
      return <DoctorFilterPopup {...commonProps} />;
    case 'details':
      return <DoctorDetailsInfoPopup {...commonProps} />;
    default:
      return null;
  }
}

DoctorsPopups.propTypes = {
  modal: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.object,
  }).isRequired,
  closeModal: PropTypes.func.isRequired,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
