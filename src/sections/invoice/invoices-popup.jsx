import PropTypes from 'prop-types';

import InvoiceFilterPopup from './invoice-filter-popup';
import InvoiceDetailsInfoPopup from './invoice-details-popup';
import InvoiceCreateEditPopup from './invoice-create-edit-popup';

export default function InvoicesPopups({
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
      return <InvoiceCreateEditPopup {...commonProps} />;
    case 'filter':
      return <InvoiceFilterPopup {...commonProps} />;
    case 'details':
      return <InvoiceDetailsInfoPopup {...commonProps} />;
    default:
      return null;
  }
}

InvoicesPopups.propTypes = {
  modal: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.object,
  }).isRequired,
  closeModal: PropTypes.func.isRequired,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
