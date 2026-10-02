import { useMemo } from 'react';
import { useGetOrderById } from 'src/services/order/queries';
import { useTranslate } from 'src/locales';

export default function useOrderDetails({ open, data = {} }) {
  const { t } = useTranslate();
  const orderId = data?._id || data?.id;

  const orderQuery = useGetOrderById(orderId, Boolean(open && orderId));

  const order = orderQuery?.data?.data || orderQuery?.data || data || {};
  const isLoading = orderQuery?.isLoading;

  const {
    _id,
    user = {},
    cartItems = [],
    shippingAddress = {},
    taxPrice = 0,
    shippingPrice = 0,
    totalOrderPrice = 0,
    paymentMethodType = 'cash',
    isPaid = false,
    paidAt,
    isDelivered = false,
    deliveredAt,
    isCancelled = false,
    cancelledAt,
    createdAt,
  } = order;

  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + (item.price || 0) * (item.count || 1), 0);
  }, [cartItems]);

  const canDeliver = !isDelivered && !isCancelled;
  const canCancel = !isCancelled;

  const formatPrice = (val) => {
    if (val === undefined || val === null || val === '') return '—';
    return `$${Number(val).toLocaleString()}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      return new Date(dateString).toLocaleString();
    } catch {
      return dateString;
    }
  };

  return {
    t,
    order,
    isLoading,
    _id,
    user,
    cartItems,
    shippingAddress,
    taxPrice,
    shippingPrice,
    totalOrderPrice,
    subtotal,
    paymentMethodType,
    isPaid,
    paidAt,
    isDelivered,
    deliveredAt,
    isCancelled,
    cancelledAt,
    createdAt,
    canDeliver,
    canCancel,
    formatPrice,
    formatDate,
  };
}
