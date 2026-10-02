import { useQuery } from '@tanstack/react-query';
import OrderApiEndpoints from './api';

export function useGetAllAdminOrders(params, enabled = true) {
  return useQuery({
    queryKey: ['all-admin-orders', params],
    queryFn: () => OrderApiEndpoints.getAllAdminOrders(params),
    enabled,
    keepPreviousData: true,
  });
}

export function useGetOrderById(orderId, enabled = true) {
  return useQuery({
    queryKey: ['order-details', orderId],
    queryFn: () => OrderApiEndpoints.getOrderById(orderId),
    enabled: Boolean(orderId) && enabled,
  });
}
