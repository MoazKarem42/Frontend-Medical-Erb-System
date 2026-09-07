import HttpHelpers from '../helpers';

const UserApiEndpoints = {
  getAllUsers: (params) =>
    HttpHelpers.authenticatedAxios
      .get('users/list_users/', { params })
      .then((response) => response.data),

  createUser: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('users/add_user/', data)
  },

  editUser: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('users/edit_user/', data)
  },



  deactivateUser: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('users/deactivate_user/', data)
  },

  reactivateUser: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('users/reactivate_user/', data)
  },



  deleteUser: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('users/deactivate_user/', data)
  },


  changeUserPassword: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('users/change_user_password/', data)
  },


  getAllPermissionsList: (params) =>
    HttpHelpers.authenticatedAxios
      .get('/users/list_permissions/', { params })
      .then((response) => response.data),


  getAllPermissionsListCategorized: (params) =>
    HttpHelpers.authenticatedAxios
      .get('/users/list_permissions_categorized/', { params })
      .then((response) => response.data),

  getUserPermissionsList: (params) =>
    HttpHelpers.authenticatedAxios
      .get('/users/list_user_permissions/', { params })
      .then((response) => response.data),

  getCurrentUserPermissionsList: (params) =>
    HttpHelpers.authenticatedAxios
      .get('/users/list_current_user_permissions/', { params })
      .then((response) => response.data),


  addUserPermission: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('users/assign_permission/', data)
  },


  removeUserPermission: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('users/remove_permission/', data)
  },



  getAllBannedUsers: (params) =>
    HttpHelpers.authenticatedAxios
      .get('adp/users/get_all_banned_users/', { params })
      .then((response) => response.data),

  markNotificationAsRead: (key, notification_id) => {
    const data = { key, notification_id };
    return HttpHelpers.authenticatedAxios.post('userManagement/mark_notification_as_read/', data)
      .then((response) => response?.data)
  },

  deleteNotification: (key, notification_id) => {
    const data = { key, notification_id };
    return HttpHelpers.authenticatedAxios.post('userManagement/delete_notification/', data)
      .then((response) => response?.data)
  },


  unBanUser: (key, dataObj) => {
    const data = { key, ...dataObj }
    return HttpHelpers.authenticatedAxios.post('adp/users/unban_user/', data)
  },



  getDailyActiveUsers: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('adp/root/get_DAU/', data)
  },

};

export default UserApiEndpoints;
