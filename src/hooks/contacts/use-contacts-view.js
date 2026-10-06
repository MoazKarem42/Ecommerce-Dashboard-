import { useState } from 'react';
import { useSnackbar } from 'notistack';
import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';
import { queryClient } from 'src/utils/react-query';
import ContactApiEndpoints from 'src/services/contact/api';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export function useContactsView() {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const { view, setView } = useViewMode('list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 600);

  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'pending' | 'in-progress' | 'resolved'
  const [readFilter, setReadFilter] = useState('all'); // 'all' | 'unread' | 'read'

  const [modal, setModal] = useState({
    type: null, // 'create' | 'reply' | 'details'
    data: null,
  });

  const [confirm, setConfirm] = useState({
    type: null, // 'delete'
    data: null,
  });

  const [loading, setLoading] = useState(false);

  // ---------------- handlers ----------------
  const openModal = (type, data = null) => {
    // When opening details, it will fetch single message which backend auto-marks isRead: true
    setModal({ type, data });
  };
  const closeModal = () => setModal({ type: null, data: null });

  const openConfirm = (type, data) => setConfirm({ type, data });
  const closeConfirm = () => setConfirm({ type: null, data: null });

  // ---------------- actions ----------------
  const deleteContactHandler = async () => {
    try {
      setLoading(true);
      const contactId = confirm.data?._id || confirm.data?.id;
      await ContactApiEndpoints.deleteContact(contactId);
      enqueueSnackbar(
        t('contacts.toasts.deleted_success') || 'Contact message deleted successfully',
        { variant: 'success' }
      );
      queryClient.invalidateQueries({ queryKey: ['all-contacts'] });
      closeConfirm();
    } catch (error) {
      const msg = handleApiError(error);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const updateStatusHandler = async (contactId, newStatus) => {
    try {
      await ContactApiEndpoints.updateContact(contactId, { status: newStatus });
      enqueueSnackbar(
        t('contacts.toasts.status_updated') || 'Status updated successfully',
        { variant: 'success' }
      );
      queryClient.invalidateQueries({ queryKey: ['all-contacts'] });
      queryClient.invalidateQueries({ queryKey: ['contact-details', contactId] });
    } catch (error) {
      const msg = handleApiError(error);
      enqueueSnackbar(msg, { variant: 'error' });
    }
  };

  return {
    t,
    view,
    searchValue,
    debouncedSearchValue,
    statusFilter,
    setStatusFilter,
    readFilter,
    setReadFilter,
    modal,
    confirm,
    loading,

    setView,
    setSearchValue,

    openModal,
    closeModal,
    openConfirm,
    closeConfirm,

    deleteContactHandler,
    updateStatusHandler,
  };
}

export default useContactsView;
