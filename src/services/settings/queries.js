import { useQuery } from '@tanstack/react-query';
import SettingsApiEndpoints from './api';

export function useGetSettings(enabled = true) {
  return useQuery({
    queryKey: ['store-settings'],
    queryFn: () => SettingsApiEndpoints.getSettings(),
    enabled,
  });
}
