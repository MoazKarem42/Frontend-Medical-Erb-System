import { useQuery } from '@tanstack/react-query';

import BranchesApiEndpoints from './api';

export function useGetAllBranches(language, enabled, params) {
  return useQuery({
    queryKey: ['all-branches', language, params],
    queryFn: () => BranchesApiEndpoints.getAllBranches(params).then((res) => res),
    enabled,
  });
}

export function useGetBranchTypesList(language, enabled, params) {
  return useQuery({
    queryKey: ['branch-types', language, params],
    queryFn: () => BranchesApiEndpoints.getBranchTypesList(params).then((res) => res),
    enabled,
  });
}

export function useGetBranchDetails(language, enabled, params) {
  return useQuery({
    queryKey: ['branch-details', language, params],
    queryFn: () => BranchesApiEndpoints.getBranchDetails(params).then((res) => res),
    enabled,
  });
}
