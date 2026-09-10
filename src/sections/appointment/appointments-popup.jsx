import PropTypes from 'prop-types';

import AppointmentFilterPopup from './appointment-filter-popup';
import AppointmentDetailsInfoPopup from './appointment-details-popup';
import AppointmentCreateEditPopup from './appointment-create-edit-popup';

export default function AppointmentsPopups({ modal, closeModal, onFiltersChange, handleClearFilters }) {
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
      return <AppointmentCreateEditPopup {...commonProps} />;
    case 'filter':
      return <AppointmentFilterPopup {...commonProps} />;
    case 'details':
      return <AppointmentDetailsInfoPopup {...commonProps} />;
    default:
      return null;
  }
}

AppointmentsPopups.propTypes = {
  modal: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.object,
  }).isRequired,
  closeModal: PropTypes.func.isRequired,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
