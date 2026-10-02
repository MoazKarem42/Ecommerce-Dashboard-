import PropTypes from 'prop-types';
import ProductCreateEditPopup from './product-create-edit-popup';
import ProductDetailsPopup from './product-details-popup';

export default function ProductsPopups({ modal, closeModal }) {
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
    default:
      return null;
  }
}

ProductsPopups.propTypes = {
  modal: PropTypes.object.isRequired,
  closeModal: PropTypes.func.isRequired,
};
