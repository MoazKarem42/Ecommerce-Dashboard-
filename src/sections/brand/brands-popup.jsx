import PropTypes from 'prop-types';
import BrandCreateEditPopup from './brand-create-edit-popup';
import BrandDetailsPopup from './brand-details-popup';

export default function BrandsPopups({ modal, closeModal }) {
  if (!modal.type) return null;

  const commonProps = {
    open: true,
    data: modal.data,
    handleClose: closeModal,
  };

  switch (modal.type) {
    case 'edit':
    case 'create':
      return <BrandCreateEditPopup {...commonProps} />;
    case 'details':
      return <BrandDetailsPopup {...commonProps} />;
    default:
      return null;
  }
}

BrandsPopups.propTypes = {
  modal: PropTypes.object.isRequired,
  closeModal: PropTypes.func.isRequired,
};
