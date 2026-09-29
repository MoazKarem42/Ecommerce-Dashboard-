import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';

import AuthApiEndpoints from './api';

export function useGetProfileData() {
  const token =
    Cookies.get('access_token') ||
    (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  return useQuery({
    queryKey: ['profile-data'],
    queryFn: () => AuthApiEndpoints.getProfileData(),
    enabled: !!token,
  });
}