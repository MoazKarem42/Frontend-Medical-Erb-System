import HttpHelpers from '../helpers';

const HomeDashboardApiEndpoints = {
  getDashboardOverview: (params) =>
    HttpHelpers.authenticatedAxios
      .get('dashboard/overview', { params })
      .then((response) => response.data),

  getDashboardAnalytics: (params) =>
    HttpHelpers.authenticatedAxios
      .get('dashboard/analytics', { params })
      .then((response) => response.data),
};

export default HomeDashboardApiEndpoints;
