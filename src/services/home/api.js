import HttpHelpers from "../helpers";

const HomeApiEndpoints = {
  getHomeData: (key) =>
    HttpHelpers.authenticatedAxios
      .get("reports/get_dashboard_reports/", { params: { key: key } })
      .then((response) => response.data)
      .catch((err) => err.data),
};

export default HomeApiEndpoints;
