import PropTypes from 'prop-types';

import PaymentFilterPopup from './payment-filter-popup';
import PaymentDetailsInfoPopup from './payment-details-popup';
import PaymentCreateEditPopup from './payment-create-edit-popup';

export default function PaymentsPopups({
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
      return <PaymentCreateEditPopup {...commonProps} />;
    case 'filter':
      return <PaymentFilterPopup {...commonProps} />;
    case 'details':
      return <PaymentDetailsInfoPopup {...commonProps} />;
    default:
      return null;
  }
}

PaymentsPopups.propTypes = {
  modal: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.object,
  }).isRequired,
  closeModal: PropTypes.func.isRequired,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
