import { useQuery } from '@tanstack/react-query';
import SubCategoryApiEndpoints from './api';

export function useGetAllSubCategories(params, enabled = true) {
  return useQuery({
    queryKey: ['all-sub-categories', params],
    queryFn: () => SubCategoryApiEndpoints.getAllSubCategories(params),
    enabled,
    keepPreviousData: true,
  });
}

export function useGetSubCategoryById(subCategoryId, enabled = true) {
  return useQuery({
    queryKey: ['sub-category-details', subCategoryId],
    queryFn: () => SubCategoryApiEndpoints.getSubCategoryById(subCategoryId),
    enabled: Boolean(subCategoryId) && enabled,
  });
}
