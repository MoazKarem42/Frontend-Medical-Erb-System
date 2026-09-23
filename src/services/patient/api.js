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

  editPatient: (patientIdOrData, optionalPayload) => {
    let patientId;
    let payload;
    let headers = {};

    if (optionalPayload !== undefined) {
      patientId =
        typeof patientIdOrData === 'object'
          ? patientIdOrData._id || patientIdOrData.id
          : patientIdOrData;
      payload = optionalPayload;
    } else if (patientIdOrData instanceof FormData) {
      patientId = patientIdOrData.get('_id') || patientIdOrData.get('id');
      payload = patientIdOrData;
      headers = { 'Content-Type': 'multipart/form-data' };
    } else {
      patientId = patientIdOrData._id || patientIdOrData.id;
      const cleanObj = { ...patientIdOrData };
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
