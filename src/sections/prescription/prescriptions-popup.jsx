import PropTypes from 'prop-types';

import PrescriptionFilterPopup from './prescription-filter-popup';
import PrescriptionDetailsInfoPopup from './prescription-details-popup';
import PrescriptionWhatsAppDialog from './prescription-whatsapp-dialog';
import PrescriptionCreateEditPopup from './prescription-create-edit-popup';

export default function PrescriptionsPopups({
  modal,
  closeModal,
  onFiltersChange,
  handleClearFilters,
  onWhatsApp,
}) {
  if (!modal.type) return null;

  const commonProps = {
    open: true,
    data: modal.data,
    handleClose: closeModal,
    onFiltersChange,
    handleClearFilters,
    onWhatsApp,
  };

  switch (modal.type) {
    case 'edit':
    case 'create':
      return <PrescriptionCreateEditPopup {...commonProps} />;
    case 'filter':
      return <PrescriptionFilterPopup {...commonProps} />;
    case 'details':
      return <PrescriptionDetailsInfoPopup {...commonProps} />;
    case 'whatsapp':
      return <PrescriptionWhatsAppDialog {...commonProps} />;
    default:
      return null;
  }
}

PrescriptionsPopups.propTypes = {
  modal: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.object,
  }).isRequired,
  closeModal: PropTypes.func.isRequired,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
  onWhatsApp: PropTypes.func,
};
