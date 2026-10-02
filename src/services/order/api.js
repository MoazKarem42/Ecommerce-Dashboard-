import HttpHelpers from '../helpers';

const OrderApiEndpoints = {
  // 1. List all orders for admin (supports pagination and boolean filters as strings)
  getAllAdminOrders: (params) => {
    const cleanParams = {};
    if (params?.page) cleanParams.page = params.page;
    if (params?.limit) cleanParams.limit = params.limit;

    if (params?.isDelivered !== undefined && params?.isDelivered !== null && params?.isDelivered !== '') {
      cleanParams.isDelivered = String(params.isDelivered);
    }
    if (params?.isPaid !== undefined && params?.isPaid !== null && params?.isPaid !== '') {
      cleanParams.isPaid = String(params.isPaid);
    }
    if (params?.isCancelled !== undefined && params?.isCancelled !== null && params?.isCancelled !== '') {
      cleanParams.isCancelled = String(params.isCancelled);
    }

    return HttpHelpers.authenticatedAxios
      .get('/orders/admin', { params: cleanParams })
      .then((response) => response.data);
  },

  // 2. Get one order details (populated user, product in cartItems)
  getOrderById: (orderId) =>
    HttpHelpers.authenticatedAxios
      .get(`/orders/${orderId}`)
      .then((response) => response.data),

  // 3. Mark an order as delivered (admin only, also sets isPaid=true for cash)
  markOrderAsDelivered: (orderId) =>
    HttpHelpers.authenticatedAxios
      .patch(`/orders/${orderId}/deliver`)
      .then((response) => response.data),

  // 4. Cancel an order (admin override at any time)
  cancelOrder: (orderId) =>
    HttpHelpers.authenticatedAxios
      .delete(`/orders/${orderId}`)
      .then((response) => response.data),
};

export default OrderApiEndpoints;
