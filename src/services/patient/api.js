import HttpHelpers from '../helpers';

const PatientApiEndpoints = {
  getAllPatients: (params) =>
    HttpHelpers.authenticatedAxios.get('patients', { params }).then((response) => response.data),

  getPatientById: (patientId) =>
    HttpHelpers.authenticatedAxios.get(`patients/${patientId}`).then((response) => response.data),

  getPatientStatement: (patientId) =>
    HttpHelpers.authenticatedAxios.get(`patients/${patientId}/statement`).then((response) => response.data),

  createPatient: (dataObj) => {
    let payload = dataObj;
    let headers = {};

    if (dataObj instanceof FormData) {
      payload = dataObj;
      headers = { 'Content-Type': 'multipart/form-data' };
    }
    return HttpHelpers.authenticatedAxios.post('patients', payload, { headers });
  },

  editPatient: (dataObj) => {
    let patientId;
    let payload = dataObj;
    let headers = {};

    if (dataObj instanceof FormData) {
      patientId = dataObj.get('_id') || dataObj.get('id');
      headers = { 'Content-Type': 'multipart/form-data' };
    } else {
      patientId = dataObj._id || dataObj.id;
      const cleanObj = { ...dataObj };
      delete cleanObj._id;
      delete cleanObj.id;
      payload = cleanObj;
    }

    return HttpHelpers.authenticatedAxios.patch(`patients/${patientId}`, payload, { headers });
  },

  deletePatient: (dataObj) => {
    const patientId = dataObj._id || dataObj.id;
    return HttpHelpers.authenticatedAxios.delete(`patients/${patientId}`);
  },
};

export default PatientApiEndpoints;
