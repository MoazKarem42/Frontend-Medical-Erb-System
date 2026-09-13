import PropTypes from 'prop-types';

import ExpenseFilterPopup from './expense-filter-popup';
import ExpenseDetailsInfoPopup from './expense-details-popup';
import ExpenseCreateEditPopup from './expense-create-edit-popup';

// ----------------------------------------------------------------------

export default function ExpensesPopups({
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
      return <ExpenseCreateEditPopup {...commonProps} />;
    case 'filter':
      return <ExpenseFilterPopup {...commonProps} />;
    case 'details':
      return <ExpenseDetailsInfoPopup {...commonProps} />;
    default:
      return null;
  }
}

ExpensesPopups.propTypes = {
  closeModal: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
  modal: PropTypes.shape({
    data: PropTypes.object,
    type: PropTypes.string,
  }).isRequired,
  onFiltersChange: PropTypes.func.isRequired,
};
