import { useQuery } from '@tanstack/react-query';
import AboutApiEndpoints from './api';

export function useGetAllAbout(enabled = true) {
  return useQuery({
    queryKey: ['all-about'],
    queryFn: () => AboutApiEndpoints.getAllAbout(),
    enabled,
  });
}

export function useGetAboutById(aboutId, enabled = true) {
  return useQuery({
    queryKey: ['about-details', aboutId],
    queryFn: () => AboutApiEndpoints.getAboutById(aboutId),
    enabled: Boolean(aboutId) && enabled,
  });
}
