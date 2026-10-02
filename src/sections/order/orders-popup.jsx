import PropTypes from 'prop-types';
import OrderDetailsPopup from './order-details-popup';

export default function OrdersPopups({ modal, closeModal, onDeliver, onCancel }) {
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
    default:
      return null;
  }
}

OrdersPopups.propTypes = {
  modal: PropTypes.object.isRequired,
  closeModal: PropTypes.func.isRequired,
  onDeliver: PropTypes.func,
  onCancel: PropTypes.func,
};
