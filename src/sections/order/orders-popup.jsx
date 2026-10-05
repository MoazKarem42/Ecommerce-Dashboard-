import PropTypes from 'prop-types';
import OrderDetailsPopup from './order-details-popup';
import OrderFilterPopup from './order-filter-popup';

export default function OrdersPopups({
  modal,
  closeModal,
  onDeliver,
  onCancel,
  filters,
  onFilterChange,
  onClearFilters,
  hasActiveFilters,
}) {
  if (!modal.type) return null;

  const commonProps = {
    open: true,
    data: modal.data,
    handleClose: closeModal,
    onDeliver,
    onCancel,
  };

  switch (modal.type) {
    case 'details':
      return <OrderDetailsPopup {...commonProps} />;
    case 'filter':
      return (
        <OrderFilterPopup
          {...commonProps}
          filters={filters}
          onFilterChange={onFilterChange}
          onClearFilters={onClearFilters}
          hasActiveFilters={hasActiveFilters}
        />
      );
    default:
      return null;
  }
}

OrdersPopups.propTypes = {
  modal: PropTypes.object.isRequired,
  closeModal: PropTypes.func.isRequired,
  onDeliver: PropTypes.func,
  onCancel: PropTypes.func,
  filters: PropTypes.object,
  onFilterChange: PropTypes.func,
  onClearFilters: PropTypes.func,
  hasActiveFilters: PropTypes.bool,
};
