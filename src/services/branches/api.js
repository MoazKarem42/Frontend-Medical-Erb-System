import HttpHelpers from '../helpers';

const BranchesApiEndpoints = {
  getAllBranches: (params) =>
    HttpHelpers.authenticatedAxios
      .get('core/list_branches/', { params })
      .then((response) => response.data),

  getBranchDetails: (params) =>
    HttpHelpers.authenticatedAxios
      .get('core/view_branch/', { params })
      .then((response) => response.data),

  getBranchTypesList: (params) =>
    HttpHelpers.authenticatedAxios
      .get('core/list_branch_types/', { params })
      .then((response) => response.data),

  deleteBranchType: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('core/delete_branch_type/', data);
  },

  addBranchType: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('core/add_branch_type/', data);
  },

  createBranch: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('core/add_branch/', data);
  },

  updateBranch: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('/core/update_branch/', data);
  },

  deleteBranch: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('core/delete_branch/', data);
  },
};

export default BranchesApiEndpoints;
