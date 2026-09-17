import PropTypes from 'prop-types';

import ReminderFilterPopup from './reminder-filter-popup';
import ReminderDetailsPopup from './reminder-details-popup';
import ReminderWhatsAppDialog from './reminder-whatsapp-dialog';
import ReminderCreateEditPopup from './reminder-create-edit-popup';

// ----------------------------------------------------------------------

export default function RemindersPopups({
  modal,
  closeModal,
  filters,
  onApplyFilters,
  onResetFilters,
  branchOptions = [],
  doctorOptions = [],
  onWhatsApp,
  onEdit,
}) {
  if (!modal || !modal.type) return null;

  switch (modal.type) {
    case 'create':
    case 'edit':
      return (
        <ReminderCreateEditPopup
          open
          handleClose={closeModal}
          data={modal.type === 'edit' ? modal.data : null}
        />
      );

    case 'details':
      return (
        <ReminderDetailsPopup
          open
          handleClose={closeModal}
          data={modal.data}
          onWhatsApp={onWhatsApp}
          onEdit={onEdit}
        />
      );

    case 'whatsapp':
      return (
        <ReminderWhatsAppDialog
          open
          handleClose={closeModal}
          data={modal.data}
        />
      );

    case 'filter':
      return (
        <ReminderFilterPopup
          open
          handleClose={closeModal}
          filters={filters}
          onApplyFilters={onApplyFilters}
          onResetFilters={onResetFilters}
          branchOptions={branchOptions}
          doctorOptions={doctorOptions}
        />
      );

    default:
      return null;
  }
}

RemindersPopups.propTypes = {
  modal: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.any,
  }).isRequired,
  closeModal: PropTypes.func.isRequired,
  filters: PropTypes.object,
  onApplyFilters: PropTypes.func,
  onResetFilters: PropTypes.func,
  branchOptions: PropTypes.array,
  doctorOptions: PropTypes.array,
  onWhatsApp: PropTypes.func,
  onEdit: PropTypes.func,
};
