import PropTypes from 'prop-types';
import ProductCreateEditPopup from './product-create-edit-popup';
import ProductDetailsPopup from './product-details-popup';
import ProductFilterPopup from './product-filter-popup';

export default function ProductsPopups({
  modal,
  closeModal,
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
  };

  switch (modal.type) {
    case 'edit':
    case 'create':
      return <ProductCreateEditPopup {...commonProps} />;
    case 'details':
      return <ProductDetailsPopup {...commonProps} />;
    case 'filter':
      return (
        <ProductFilterPopup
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

ProductsPopups.propTypes = {
  modal: PropTypes.object.isRequired,
  closeModal: PropTypes.func.isRequired,
  filters: PropTypes.object,
  onFilterChange: PropTypes.func,
  onClearFilters: PropTypes.func,
  hasActiveFilters: PropTypes.bool,
};
