import HttpHelpers from '../helpers';

const ClinicApiEndpoints = {
  getAllClinics: (params) =>
    HttpHelpers.authenticatedAxios.get('clinics', { params }).then((response) => response.data),

  getClinicById: (clinicId) =>
    HttpHelpers.authenticatedAxios.get(`clinics/${clinicId}`).then((response) => response.data),

  createClinic: (dataObj) => {
    let payload = dataObj;
    let headers = {};

    if (dataObj instanceof FormData) {
      payload = dataObj;
      headers = { 'Content-Type': 'multipart/form-data' };
    } else if (typeof dataObj === 'object' && dataObj !== null) {
      const formData = new FormData();
      Object.keys(dataObj).forEach((key) => {
        if (dataObj[key] !== undefined && dataObj[key] !== null && dataObj[key] !== '') {
          formData.append(key, dataObj[key]);
        }
      });
      payload = formData;
      headers = { 'Content-Type': 'multipart/form-data' };
    }

    return HttpHelpers.authenticatedAxios.post('clinics', payload, { headers });
  },

  editClinic: (dataObj) => {
    let clinicId;
    let payload;
    let headers = {};

    if (dataObj instanceof FormData) {
      clinicId = dataObj.get('_id') || dataObj.get('id');
      payload = dataObj;
      headers = { 'Content-Type': 'multipart/form-data' };
    } else {
      clinicId = dataObj._id || dataObj.id;
      const formData = new FormData();
      Object.keys(dataObj).forEach((key) => {
        if (
          key !== '_id' &&
          key !== 'id' &&
          dataObj[key] !== undefined &&
          dataObj[key] !== null &&
          dataObj[key] !== ''
        ) {
          formData.append(key, dataObj[key]);
        }
      });
      payload = formData;
      headers = { 'Content-Type': 'multipart/form-data' };
    }

    return HttpHelpers.authenticatedAxios.patch(`clinics/${clinicId}`, payload, { headers });
  },

  deactivateClinic: (dataObj) => {
    const clinicId =
      dataObj instanceof FormData
        ? dataObj.get('_id') || dataObj.get('id')
        : dataObj._id || dataObj.id;
    return HttpHelpers.authenticatedAxios.delete(`clinics/${clinicId}`);
  },

  reactivateClinic: (dataObj) => {
    const clinicId =
      dataObj instanceof FormData
        ? dataObj.get('_id') || dataObj.get('id')
        : dataObj._id || dataObj.id;
    return HttpHelpers.authenticatedAxios.patch(`clinics/${clinicId}`, { isActive: true });
  },

  deleteClinic: (dataObj) => {
    const clinicId =
      dataObj instanceof FormData
        ? dataObj.get('_id') || dataObj.get('id')
        : dataObj._id || dataObj.id;
    return HttpHelpers.authenticatedAxios.delete(`clinics/${clinicId}`);
  },
};

export default ClinicApiEndpoints;
