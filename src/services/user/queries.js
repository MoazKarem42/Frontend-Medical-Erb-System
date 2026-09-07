import { useQuery } from '@tanstack/react-query';

import AuthApiEndpoints from './api';

export function useGetAllUsers(language, enabled, params) {

  return useQuery({
    queryKey: ['all-users', language, params],
    queryFn: () => AuthApiEndpoints.getAllUsers(params).then(res => res),
    enabled,
  });
}


  export function useGetAllPermissionsList(language, enabled,params) {

    return useQuery({
      queryKey: ['list-permissions', language,params],
      queryFn: () => AuthApiEndpoints.getAllPermissionsList(params).then(res => res),
      enabled,
    });
  }

  export function useGetAllPermissionsListCategorized(language, enabled, params) {
    return useQuery({
      queryKey: ['list-permissions-categorized', language, params],
      queryFn: () => AuthApiEndpoints.getAllPermissionsListCategorized(params).then(res => res),
      enabled,
    });
  }


export function useGetUserPermissionsList(language, enabled, params) {

  return useQuery({
    queryKey: ['list-user-permissions', language,params],
    queryFn: () => AuthApiEndpoints.getUserPermissionsList(params).then(res => res),
    enabled,
  });
}

export function useGetCurrentUserPermissionsList(language, enabled, params) {
  return useQuery({
    queryKey: ['list-current-user-permissions', language, params],
    queryFn: () => AuthApiEndpoints.getCurrentUserPermissionsList(params).then(res => res),
    enabled,
  });
}

export function useGetAllBannedUsers(language, enabled, params) {

  return useQuery({
    queryKey: ['banned-users', language,params],
    queryFn: () => AuthApiEndpoints.getAllBannedUsers(params).then(res => res),
    enabled,
  });
}

export function useGetDailyActiveUsers(language, date, enabled) {

  return useQuery({
    queryKey: ['active-users', language,date],
    queryFn: () => AuthApiEndpoints.getDailyActiveUsers('active-users', {date}).then(res => res?.data),
    enabled,
  });
}