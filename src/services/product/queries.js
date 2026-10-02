import { useQuery } from '@tanstack/react-query';
import ProductApiEndpoints from './api';

export function useGetAllProducts(params, enabled = true) {
  return useQuery({
    queryKey: ['all-products', params],
    queryFn: () => ProductApiEndpoints.getAllProducts(params),
    enabled,
    keepPreviousData: true,
  });
}

export function useGetProductById(productId, enabled = true) {
  return useQuery({
    queryKey: ['product-details', productId],
    queryFn: () => ProductApiEndpoints.getProductById(productId),
    enabled: Boolean(productId) && enabled,
  });
}
