import { useQuery } from '@tanstack/react-query';
import CategoryApiEndpoints from './api';

export function useGetAllCategories(params, enabled = true) {
  return useQuery({
    queryKey: ['all-categories', params],
    queryFn: () => CategoryApiEndpoints.getAllCategories(params),
    enabled,
    keepPreviousData: true,
  });
}

export function useGetCategoryById(categoryId, enabled = true) {
  return useQuery({
    queryKey: ['category-details', categoryId],
    queryFn: () => CategoryApiEndpoints.getCategoryById(categoryId),
    enabled: Boolean(categoryId) && enabled,
  });
}
