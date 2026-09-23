import HttpHelpers from '../helpers';

const MedicalRecordApiEndpoints = {
  getAllMedicalRecords: (params) =>
    HttpHelpers.authenticatedAxios.get('medical-records', { params }).then((response) => response.data),

  getMedicalRecordById: (recordId) =>
    HttpHelpers.authenticatedAxios.get(`medical-records/${recordId}`).then((response) => response.data),

  createMedicalRecord: (dataObj) => {
    let payload = dataObj;
    let headers = {};

    if (dataObj instanceof FormData) {
      payload = dataObj;
      headers = { 'Content-Type': 'multipart/form-data' };
    }
    return HttpHelpers.authenticatedAxios.post('medical-records', payload, { headers });
  },

  editMedicalRecord: (recordIdOrData, optionalPayload) => {
    let recordId;
    let payload;
    let headers = {};

    if (optionalPayload !== undefined) {
      recordId =
        typeof recordIdOrData === 'object'
          ? recordIdOrData._id || recordIdOrData.id
          : recordIdOrData;
      payload = optionalPayload;
    } else if (recordIdOrData instanceof FormData) {
      recordId = recordIdOrData.get('_id') || recordIdOrData.get('id');
      payload = recordIdOrData;
      headers = { 'Content-Type': 'multipart/form-data' };
    } else {
      recordId = recordIdOrData._id || recordIdOrData.id;
      const cleanObj = { ...recordIdOrData };
      delete cleanObj._id;
      delete cleanObj.id;
      payload = cleanObj;
    }

    return HttpHelpers.authenticatedAxios.patch(`medical-records/${recordId}`, payload, { headers });
  },

  deleteMedicalRecord: (dataObj) => {
    const recordId = typeof dataObj === 'object' ? dataObj._id || dataObj.id : dataObj;
    return HttpHelpers.authenticatedAxios.delete(`medical-records/${recordId}`);
  },

  restoreMedicalRecord: (dataObj) => {
    const recordId = typeof dataObj === 'object' ? dataObj._id || dataObj.id : dataObj;
    return HttpHelpers.authenticatedAxios.patch(`medical-records/${recordId}/restore`);
  },

  deleteAttachment: (recordId, attachmentId) =>
    HttpHelpers.authenticatedAxios.delete(`medical-records/${recordId}/attachments/${attachmentId}`),
};

export default MedicalRecordApiEndpoints;
