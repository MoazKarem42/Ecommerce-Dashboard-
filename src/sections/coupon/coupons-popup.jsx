import PropTypes from 'prop-types';

import CouponCreateEditPopup from './coupon-create-edit-popup';

export default function CouponsPopups({ modal, closeModal }) {
  if (!modal?.type) return null;

  const commonProps = {
    open: true,
    data: modal.data,
    handleClose: closeModal,
  };

  switch (modal.type) {
    case 'edit':
    case 'create':
      return <CouponCreateEditPopup {...commonProps} />;
    default:
      return null;
  }
}

CouponsPopups.propTypes = {
  modal: PropTypes.object.isRequired,
  closeModal: PropTypes.func.isRequired,
};
