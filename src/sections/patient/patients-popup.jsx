import PropTypes from 'prop-types';

import PatientFilterPopup from './patient-filter-popup';
import PatientDetailsInfoPopup from './patient-details-popup';
import PatientCreateEditPopup from './patient-create-edit-popup';

export default function PatientsPopups({ modal, closeModal, onFiltersChange, handleClearFilters }) {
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
      return <PatientCreateEditPopup {...commonProps} />;
    case 'filter':
      return <PatientFilterPopup {...commonProps} />;
    case 'details':
      return <PatientDetailsInfoPopup {...commonProps} />;
    default:
      return null;
  }
}

PatientsPopups.propTypes = {
  modal: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.object,
  }).isRequired,
  closeModal: PropTypes.func.isRequired,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
