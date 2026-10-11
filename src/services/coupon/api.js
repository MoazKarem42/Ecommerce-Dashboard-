import HttpHelpers from '../helpers';

const CouponApiEndpoints = {
  // 1. List coupons
  getAllCoupons: (params) => {
    const cleanParams = {};
    if (params?.page !== undefined && params?.page !== null) cleanParams.page = params.page;
    if (params?.limit !== undefined && params?.limit !== null) cleanParams.limit = params.limit;
    if (params?.search) cleanParams.search = params.search;

    return HttpHelpers.authenticatedAxios
      .get('/coupons', { params: cleanParams })
      .then((response) => response.data);
  },

  // 2. Get one coupon
  getCouponById: (couponId) =>
    HttpHelpers.authenticatedAxios
      .get(`/coupons/${couponId}`)
      .then((response) => response.data),

  // 3. Create a coupon
  createCoupon: (data) =>
    HttpHelpers.authenticatedAxios
      .post('/coupons', data)
      .then((response) => response.data),

  // 4. Update a coupon (send only changed fields)
  updateCoupon: (couponId, data) =>
    HttpHelpers.authenticatedAxios
      .patch(`/coupons/${couponId}`, data)
      .then((response) => response.data),

  // 5. Delete a coupon
  deleteCoupon: (couponId) =>
    HttpHelpers.authenticatedAxios
      .delete(`/coupons/${couponId}`)
      .then((response) => response.data),
};

export default CouponApiEndpoints;
