import { useQuery } from '@tanstack/react-query';

import CouponApiEndpoints from './api';

export function useGetAllCoupons(params, enabled = true) {
  return useQuery({
    queryKey: ['all-coupons', params],
    queryFn: () => CouponApiEndpoints.getAllCoupons(params),
    enabled,
    placeholderData: (previousData) => previousData,
  });
}

export function useGetCouponById(couponId, enabled = true) {
  return useQuery({
    queryKey: ['coupon-details', couponId],
    queryFn: () => CouponApiEndpoints.getCouponById(couponId),
    enabled: Boolean(couponId) && enabled,
  });
}
