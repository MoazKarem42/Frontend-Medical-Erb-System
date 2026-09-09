import HttpHelpers from '../helpers';

const BranchApiEndpoints = {
  getAllBranches: (params) =>
    HttpHelpers.authenticatedAxios.get('branches', { params }).then((response) => response.data),

  getBranchById: (branchId) =>
    HttpHelpers.authenticatedAxios.get(`branches/${branchId}`).then((response) => response.data),

  createBranch: (dataObj) => HttpHelpers.authenticatedAxios.post('branches', dataObj),

  editBranch: (dataObj) => {
    const branchId = dataObj._id || dataObj.id;
    const { _id, id, ...payload } = dataObj;
    return HttpHelpers.authenticatedAxios.patch(`branches/${branchId}`, payload);
  },

  deleteBranch: (dataObj) => {
    const branchId = dataObj._id || dataObj.id;
    return HttpHelpers.authenticatedAxios.delete(`branches/${branchId}`);
  },
};

export default BranchApiEndpoints;
