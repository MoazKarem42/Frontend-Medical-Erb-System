import PropTypes from 'prop-types';

import ServiceFilterPopup from './service-filter-popup';
import ServiceDetailsInfoPopup from './service-details-popup';
import ServiceCreateEditPopup from './service-create-edit-popup';

export default function ServicesPopups({
  modal,
  closeModal,
  onFiltersChange,
  handleClearFilters,
}) {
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
      return <ServiceCreateEditPopup {...commonProps} />;
    case 'filter':
      return <ServiceFilterPopup {...commonProps} />;
    case 'details':
      return <ServiceDetailsInfoPopup {...commonProps} />;
    default:
      return null;
  }
}

ServicesPopups.propTypes = {
  modal: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.object,
  }).isRequired,
  closeModal: PropTypes.func.isRequired,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
