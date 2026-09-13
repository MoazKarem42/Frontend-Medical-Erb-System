import { useQuery } from '@tanstack/react-query';

import ExpenseApiEndpoints from './api';

export function useGetAllExpenses(language, enabled, params) {
  return useQuery({
    queryKey: ['all-expenses', language, params],
    queryFn: () => ExpenseApiEndpoints.getAllExpenses(params).then((res) => res),
    enabled,
  });
}

export function useGetExpenseSummary(language, enabled, params) {
  return useQuery({
    queryKey: ['expense-summary', language, params],
    queryFn: () => ExpenseApiEndpoints.getExpenseSummary(params).then((res) => res),
    enabled,
  });
}

export function useGetExpenseById(language, id, enabled) {
  return useQuery({
    queryKey: ['expense-details', language, id],
    queryFn: () => ExpenseApiEndpoints.getExpenseById(id).then((res) => res),
    enabled: Boolean(enabled && id),
  });
}
