import { useQuery } from '@tanstack/react-query';

import FriendsApiEndpoints from './api';

export function useGetFriends(language, enabled) {
  return useQuery({
    queryKey: [`friends`, language],
    queryFn: () => FriendsApiEndpoints.getFriends(`friends`).then(res => {
      return res?.data
    }),
    enabled: enabled,
  });
};


export function useGetSuggestFriends(language, enabled) {
  return useQuery({
    queryKey: [`suggest-friends`, language],
    queryFn: () => FriendsApiEndpoints.getSuggestFriends(`suggest-friends`).then(res => {
      return res?.data
    }),
    enabled: enabled,
  });
};


export function useGetGuestProfile(language, user_id, enabled) {
  return useQuery({
    queryKey: [`user-${user_id}`, language],
    queryFn: () => FriendsApiEndpoints.viewProfile(`user-${user_id}`, user_id).then(res => {
      return res?.data
    }),
    enabled: enabled,
  });
};

export function useGetSentFriends(language, enabled) {
  return useQuery({
    queryKey: [`sent-friends`, language],
    queryFn: () => FriendsApiEndpoints.getSentFriends(`sent-friends`).then(res => {
      return res?.data
    }),
    enabled: enabled,
  });
};


export function useGetRequestsFriends(language, enabled) {
  return useQuery({
    queryKey: [`requests-friends`, language],
    queryFn: () => FriendsApiEndpoints.getRequestsFriends(`requests-friends`).then(res => {
      return res?.data
    }),
    enabled: enabled,
  });
};

export function useGetSearchFriend(language, username, enabled) {
  return useQuery({
    queryKey: [`search-friend-${username}`, language],
    queryFn: () => FriendsApiEndpoints.searchFriend(`search-friend-${username}`, username).then(res => {
      return res?.data
    }),
    enabled: enabled,
  });
};


export function useGetUserTournaments(language, params, enabled) {
  return useQuery({
    queryKey: [`user-tournaments-${params?.user_id}`, language],
    queryFn: () => FriendsApiEndpoints.getUserTournaments(params).then(res => {
      return res?.data
    }),
    enabled: enabled,
  });
};