import { useQuery } from '@tanstack/react-query';

import InvoiceApiEndpoints from './api';

export function useGetAllInvoices(language, enabled, params) {
  return useQuery({
    queryKey: ['all-invoices', language, params],
    queryFn: () => InvoiceApiEndpoints.getAllInvoices(params).then((res) => res),
    enabled,
  });
}

export function useGetInvoiceById(language, id, enabled) {
  return useQuery({
    queryKey: ['invoice-details', language, id],
    queryFn: () => InvoiceApiEndpoints.getInvoiceById(id).then((res) => res),
    enabled: Boolean(enabled && id),
  });
}
