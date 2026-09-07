import HttpHelpers from '../helpers';

const FriendsApiEndpoints = {
  getFriends: (key) => {
    return HttpHelpers.authenticatedAxios.get('teamfinder/get_friends/', { key: key })
  },

  getSuggestFriends: (key) => {
    return HttpHelpers.authenticatedAxios.get('teamfinder/suggest_friends/', { key: key })
  },

  viewProfile: (key, user_id, headers) => {
    const data = { key, user_id };
    return HttpHelpers.authenticatedAxios.post('adp/users/get_user/', data, headers)
  },

  sendFriendRequest: (key, receiver, headers) => {
    const data = { key, receiver };
    return HttpHelpers.authenticatedAxios.post('teamfinder/sendFriendRequest/', data, headers)
  },

  cancelFriendRequest: (key, req_id) => {
    const data = { key, req_id };
    return HttpHelpers.authenticatedAxios.post('teamfinder/cancel_request/', data)
  },

  acceptFriendRequest: (key, req_id) => {
    const data = { key, req_id };
    return HttpHelpers.authenticatedAxios.post('teamfinder/accept_request/', data)
  },


  rejectFriendRequest: (key, req_id) => {
    const data = { key, req_id };
    return HttpHelpers.authenticatedAxios.post('teamfinder/reject_request/', data)
  },

  searchFriend: (key, username) => {
    const data = { key, username };
    return HttpHelpers.authenticatedAxios.post('teamfinder/search_user/', data)
  },


  getSentFriends: (key) => {
    return HttpHelpers.authenticatedAxios.get('teamfinder/get_sent_requests/', { key: key })
  },


  getRequestsFriends: (key) => {
    return HttpHelpers.authenticatedAxios.get('teamfinder/get_friend_requests/', { key: key })
  },

  removeFriend: (key, user_id) => {
    const data = { key, user_id };
    return HttpHelpers.authenticatedAxios.post('teamfinder/remove_friend/', data)
  },

  getUserTournaments: (params, headers) => {
  
    return HttpHelpers.authenticatedAxios.get('adp/users/get_user_participated_tournaments/', {params}, headers)
  },

};

export default FriendsApiEndpoints;