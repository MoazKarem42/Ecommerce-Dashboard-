import { useState } from 'react';
import { useSnackbar } from 'notistack';
import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';
import { queryClient } from 'src/utils/react-query';
import OrderApiEndpoints from 'src/services/order/api';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export function useOrdersView() {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const { view, setView } = useViewMode('list');

  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 600);

  const [filters, setFilters] = useState({
    isDelivered: '',
    isPaid: '',
    isCancelled: '',
  });

  const [modal, setModal] = useState({
    type: null, // 'details' | 'filter'
    data: null,
  });

  const [confirm, setConfirm] = useState({
    type: null, // 'deliver' | 'cancel'
    data: null,
  });

  const [loading, setLoading] = useState(false);

  // ---------------- Handlers ----------------
  const openModal = (type, data = null) => setModal({ type, data });
  const closeModal = () => setModal({ type: null, data: null });

  const openConfirm = (type, data) => setConfirm({ type, data });
  const closeConfirm = () => setConfirm({ type: null, data: null });

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      isDelivered: '',
      isPaid: '',
      isCancelled: '',
    });
  };

  const hasActiveFilters = Boolean(
    filters.isDelivered !== '' ||
    filters.isPaid !== '' ||
    filters.isCancelled !== ''
  );

  // ---------------- Actions ----------------
  const deliverOrderHandler = async () => {
    try {
      setLoading(true);
      const orderId = confirm.data?._id || confirm.data?.id;
      await OrderApiEndpoints.markOrderAsDelivered(orderId);
      enqueueSnackbar(
        t('orders.toasts.deliver_success') || 'Order marked as delivered successfully',
        { variant: 'success' }
      );
      queryClient.invalidateQueries({ queryKey: ['all-admin-orders'] });
      queryClient.invalidateQueries({ queryKey: ['order-details', orderId] });
      closeConfirm();
    } catch (error) {
      const msg = handleApiError(error);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const cancelOrderHandler = async () => {
    try {
      setLoading(true);
      const orderId = confirm.data?._id || confirm.data?.id;
      await OrderApiEndpoints.cancelOrder(orderId);
      enqueueSnackbar(
        t('orders.toasts.cancel_success') || 'Order cancelled successfully',
        { variant: 'success' }
      );
      queryClient.invalidateQueries({ queryKey: ['all-admin-orders'] });
      queryClient.invalidateQueries({ queryKey: ['order-details', orderId] });
      closeConfirm();
    } catch (error) {
      const msg = handleApiError(error);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatusHandler = async (orderId, newStatus) => {
    try {
      setLoading(true);
      await OrderApiEndpoints.updateOrderStatus(orderId, newStatus);
      enqueueSnackbar(
        t('orders.toasts.status_updated') || 'Order status updated successfully',
        { variant: 'success' }
      );
      queryClient.invalidateQueries({ queryKey: ['all-admin-orders'] });
      queryClient.invalidateQueries({ queryKey: ['order-details', orderId] });
    } catch (error) {
      const msg = handleApiError(error);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return {
    t,
    view,
    setView,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    filters,
    handleFilterChange,
    handleClearFilters,
    hasActiveFilters,
    modal,
    confirm,
    loading,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    deliverOrderHandler,
    cancelOrderHandler,
    updateOrderStatusHandler,
  };
}

export default useOrdersView;
