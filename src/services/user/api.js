import HttpHelpers from '../helpers';

const UserApiEndpoints = {
  getAllUsers: (params) =>
    HttpHelpers.authenticatedAxios.get('users', { params }).then((response) => response.data),

  createUser: (dataObj) => HttpHelpers.authenticatedAxios.post('users', dataObj),

  editUser: (dataObj) => {
    const userId = dataObj._id || dataObj.id;
    return HttpHelpers.authenticatedAxios.patch(`users/${userId}`, dataObj);
  },

  deactivateUser: (dataObj) => {
    const userId = dataObj._id || dataObj.id;
    return HttpHelpers.authenticatedAxios.patch(`users/${userId}/deactivate`, dataObj);
  },

  reactivateUser: (dataObj) => {
    const userId = dataObj._id || dataObj.id;
    return HttpHelpers.authenticatedAxios.patch(`users/${userId}/reactivate`, dataObj);
  },

  deleteUser: (dataObj) => {
    const userId = dataObj._id || dataObj.id;
    return HttpHelpers.authenticatedAxios.delete(`users/${userId}`);
  },

  changePassword: (dataObj) => {
    const userId = dataObj._id || dataObj.id;
    return HttpHelpers.authenticatedAxios.patch(`users/${userId}/change-password`, dataObj);
  },
};

export default UserApiEndpoints;
