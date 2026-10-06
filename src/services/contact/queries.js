import { useQuery } from '@tanstack/react-query';
import ContactApiEndpoints from './api';

export function useGetAllContacts(params, enabled = true) {
  return useQuery({
    queryKey: ['all-contacts', params],
    queryFn: () => ContactApiEndpoints.getAllContacts(params),
    enabled,
    keepPreviousData: true,
  });
}

export function useGetContactById(contactId, enabled = true) {
  return useQuery({
    queryKey: ['contact-details', contactId],
    queryFn: () => ContactApiEndpoints.getContactById(contactId),
    enabled: Boolean(contactId) && enabled,
  });
}
