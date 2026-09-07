import ToDoListCreateEditPopup from './to-do-list-create-edit-popup';
import ToDoListFilterPopup from './to-do-list-filter-popup';

export default function ToDoListPopups({ modal, closeModal, onFiltersChange, handleClearFilters }) {
  if (!modal.type) return null;

  const commonProps = {
    open: true,
    data: modal.data,
    handleClose: closeModal,
  };

  switch (modal.type) {
    case 'create':
    case 'edit':
      return <ToDoListCreateEditPopup {...commonProps} />;

    case 'filters':
      return (
        <ToDoListFilterPopup
          {...commonProps}
          onFiltersChange={onFiltersChange}
          handleClearFilters={handleClearFilters}
        />
      );

    default:
      return null;
  }
}
