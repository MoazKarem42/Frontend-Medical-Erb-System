import AppointmentCreateEditPopup from './appointment-create-edit-popup';
import AppointmentDetailsPopup from './appointment-details-popup';
import AppointmentFilterPopup from './appointment-filter';

export default function AppointmentPopups({
  modal,
  closeModal,
  onFiltersChange,
  handleClearFilters,
  onEditClicked,

  isAppointmentPage,
  leadId,
}) {
  if (!modal.type) return null;

  const commonProps = {
    open: true,
    data: modal.data,
    handleClose: closeModal,
  };

  switch (modal.type) {
    case 'create':
    case 'edit':
      return (
        <AppointmentCreateEditPopup
          {...commonProps}
          isAppointmentPage={isAppointmentPage}
          leadId={leadId}
        />
      );

    case 'details':
      return (
        <AppointmentDetailsPopup
          {...commonProps}
          onEditClicked={(data) => {
            closeModal();
            onEditClicked(data);
          }}
        />
      );

    case 'filters':
      return (
        <AppointmentFilterPopup
          {...commonProps}
          onFiltersChange={onFiltersChange}
          handleClearFilters={handleClearFilters}
        />
      );

    default:
      return null;
  }
}
