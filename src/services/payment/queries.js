import { useQuery } from '@tanstack/react-query';

import PaymentApiEndpoints from './api';

export function useGetAllPayments(language, enabled, params) {
  return useQuery({
    queryKey: ['all-payments', language, params],
    queryFn: () => PaymentApiEndpoints.getAllPayments(params).then((res) => res),
    enabled,
  });
}

export function useGetPaymentById(language, id, enabled) {
  return useQuery({
    queryKey: ['payment-details', language, id],
    queryFn: () => PaymentApiEndpoints.getPaymentById(id).then((res) => res),
    enabled: Boolean(enabled && id),
  });
}
