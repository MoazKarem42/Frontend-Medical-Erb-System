import HttpHelpers from '../helpers';

const ServiceApiEndpoints = {
  getAllServices: (params) =>
    HttpHelpers.authenticatedAxios.get('services', { params }).then((response) => response.data),

  getServiceById: (serviceId) =>
    HttpHelpers.authenticatedAxios.get(`services/${serviceId}`).then((response) => response.data),

  createService: (dataObj) => HttpHelpers.authenticatedAxios.post('services', dataObj),

  editService: (dataObj) => {
    const serviceId = dataObj._id || dataObj.id;
    const cleanObj = { ...dataObj };
    delete cleanObj._id;
    delete cleanObj.id;
    return HttpHelpers.authenticatedAxios.patch(`services/${serviceId}`, cleanObj);
  },

  deleteService: (dataObj) => {
    const serviceId =
      typeof dataObj === 'object' && dataObj !== null ? dataObj._id || dataObj.id : dataObj;
    return HttpHelpers.authenticatedAxios.delete(`services/${serviceId}`);
  },
};

export default ServiceApiEndpoints;
