import PropTypes from 'prop-types';

import MedicalRecordFilterPopup from './medical-record-filter-popup';
import MedicalRecordDetailsInfoPopup from './medical-record-details-popup';
import MedicalRecordCreateEditPopup from './medical-record-create-edit-popup';

export default function MedicalRecordsPopups({
  modal,
  closeModal,
  onFiltersChange,
  handleClearFilters,
  onDeleteAttachmentConfirm,
}) {
  if (!modal.type) return null;

  const commonProps = {
    open: true,
    data: modal.data,
    handleClose: closeModal,
    onFiltersChange,
    handleClearFilters,
    onDeleteAttachmentConfirm,
  };

  switch (modal.type) {
    case 'edit':
    case 'create':
      return <MedicalRecordCreateEditPopup {...commonProps} />;
    case 'filter':
      return <MedicalRecordFilterPopup {...commonProps} />;
    case 'details':
      return <MedicalRecordDetailsInfoPopup {...commonProps} />;
    default:
      return null;
  }
}

MedicalRecordsPopups.propTypes = {
  modal: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.object,
  }).isRequired,
  closeModal: PropTypes.func.isRequired,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
  onDeleteAttachmentConfirm: PropTypes.func,
};
