import PropTypes from 'prop-types';
import ContactCreatePopup from './contact-create-popup';
import ContactReplyPopup from './contact-reply-popup';
import ContactDetailsPopup from './contact-details-popup';

export default function ContactPopups({ modal, closeModal, onReply }) {
  if (!modal.type) return null;

  const commonProps = {
    open: true,
    data: modal.data,
    handleClose: closeModal,
  };

  switch (modal.type) {
    case 'create':
      return <ContactCreatePopup {...commonProps} />;
    case 'reply':
      return <ContactReplyPopup {...commonProps} />;
    case 'details':
      return <ContactDetailsPopup {...commonProps} onReply={onReply} />;
    default:
      return null;
  }
}

ContactPopups.propTypes = {
  modal: PropTypes.object.isRequired,
  closeModal: PropTypes.func.isRequired,
  onReply: PropTypes.func,
};
