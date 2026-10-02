import { useState } from 'react';

export default function useOrderTableRow({ row }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [mousePos, setMousePos] = useState(null);

  const handleContextMenu = (e) => {
    e.preventDefault();
    setMousePos({
      mouseX: e.clientX,
      mouseY: e.clientY,
    });
    setAnchorEl(null);
  };

  const handleIconClick = (e) => {
    setAnchorEl(e.currentTarget);
    setMousePos(null);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setMousePos(null);
  };

  const _id = row?._id || '';
  const user = row?.user || {};
  const cartItems = row?.cartItems || [];
  const totalOrderPrice = row?.totalOrderPrice ?? 0;
  const paymentMethodType = row?.paymentMethodType || 'cash';
  const isPaid = Boolean(row?.isPaid);
  const paidAt = row?.paidAt;
  const isDelivered = Boolean(row?.isDelivered);
  const deliveredAt = row?.deliveredAt;
  const isCancelled = Boolean(row?.isCancelled);
  const cancelledAt = row?.cancelledAt;
  const createdAt = row?.createdAt || '';
  const shippingAddress = row?.shippingAddress || {};

  const canDeliver = !isDelivered && !isCancelled;
  const canCancel = !isCancelled;

  const totalItemsCount = cartItems.reduce((acc, item) => acc + (item.count || 1), 0);

  const formatPrice = (val) => {
    if (val === undefined || val === null || val === '') return '—';
    return `$${Number(val).toLocaleString()}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  return {
    _id,
    user,
    cartItems,
    totalItemsCount,
    totalOrderPrice,
    paymentMethodType,
    isPaid,
    paidAt,
    isDelivered,
    deliveredAt,
    isCancelled,
    cancelledAt,
    createdAt,
    shippingAddress,
    canDeliver,
    canCancel,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    formatPrice,
    formatDate,
  };
}
