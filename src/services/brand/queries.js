import { useQuery } from '@tanstack/react-query';
import BrandApiEndpoints from './api';

export function useGetAllBrands(params, enabled = true) {
  return useQuery({
    queryKey: ['all-brands', params],
    queryFn: () => BrandApiEndpoints.getAllBrands(params),
    enabled,
    keepPreviousData: true,
  });
}

export function useGetBrandById(brandId, enabled = true) {
  return useQuery({
    queryKey: ['brand-details', brandId],
    queryFn: () => BrandApiEndpoints.getBrandById(brandId),
    enabled: Boolean(brandId) && enabled,
  });
}
