import { useQuery } from '@tanstack/react-query';
import ToDoListApiEndpoints from './api';

export function useGetAllToDoList(language, enabled, params) {
  return useQuery({
    queryKey: ['all-to-do-list', language, params],
    queryFn: () => ToDoListApiEndpoints.getAllToDoList(params).then((res) => res),
    enabled,
  });
}

export function useGetAllToDoListGrid(language, enabled, params) {
  return useQuery({
    queryKey: ['all-to-do-list-grid', language, params],
    queryFn: () => ToDoListApiEndpoints.getAllToDoListGrid(params).then((res) => res),
    enabled,
  });
}

export function useGetToDoListDetails(language, enabled, params) {
  return useQuery({
    queryKey: ['to-do-list-details', language, params],
    queryFn: () => ToDoListApiEndpoints.getToDoDetails(params).then((res) => res),
    enabled,
  });
}
