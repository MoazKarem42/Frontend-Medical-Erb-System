import { useQuery } from '@tanstack/react-query';

import BranchApiEndpoints from './api';

export function useGetAllBranches(language, enabled, params) {
  return useQuery({
    queryKey: ['all-branches', language, params],
    queryFn: () => BranchApiEndpoints.getAllBranches(params).then((res) => res),
    enabled,
  });
}

export function useGetBranchById(language, id, enabled) {
  return useQuery({
    queryKey: ['branch-details', language, id],
    queryFn: () => BranchApiEndpoints.getBranchById(id).then((res) => res),
    enabled: Boolean(enabled && id),
  });
}
