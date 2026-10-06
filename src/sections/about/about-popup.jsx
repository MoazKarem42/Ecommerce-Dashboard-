import PropTypes from 'prop-types';
import AboutCreateEditPopup from './about-create-edit-popup';
import AboutBatchPopup from './about-batch-popup';
import AboutDetailsPopup from './about-details-popup';

export default function AboutPopups({ modal, closeModal, allItems = [] }) {
  if (!modal.type) return null;

  const commonProps = {
    open: true,
    data: modal.data,
    handleClose: closeModal,
  };

  switch (modal.type) {
    case 'edit':
    case 'create':
      return <AboutCreateEditPopup {...commonProps} />;
    case 'batch':
      return <AboutBatchPopup {...commonProps} currentItems={allItems} />;
    case 'details':
      return <AboutDetailsPopup {...commonProps} />;
    default:
      return null;
  }
}

AboutPopups.propTypes = {
  modal: PropTypes.object.isRequired,
  closeModal: PropTypes.func.isRequired,
  allItems: PropTypes.array,
};
