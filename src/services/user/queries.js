import { useQuery } from '@tanstack/react-query';
import UserApiEndpoints from './api';

export function useGetAllUsers(params, enabled = true) {
  return useQuery({
    queryKey: ['all-users', params],
    queryFn: () => UserApiEndpoints.getAllUsers(params),
    enabled,
    keepPreviousData: true,
  });
}

export function useGetUserById(userId, enabled = true) {
  return useQuery({
    queryKey: ['user-details', userId],
    queryFn: () => UserApiEndpoints.getUserById(userId),
    enabled: Boolean(userId) && enabled,
  });
}