import HttpHelpers from '../helpers';

const PrescriptionApiEndpoints = {
  getAllPrescriptions: (params) =>
    HttpHelpers.authenticatedAxios.get('prescriptions', { params }).then((response) => response.data),

  getPrescriptionById: (prescriptionId) =>
    HttpHelpers.authenticatedAxios.get(`prescriptions/${prescriptionId}`).then((response) => response.data),

  createPrescription: (dataObj) =>
    HttpHelpers.authenticatedAxios.post('prescriptions', dataObj),

  editPrescription: (dataObj) => {
    const prescriptionId = dataObj._id || dataObj.id;
    const cleanObj = { ...dataObj };
    delete cleanObj._id;
    delete cleanObj.id;

    return HttpHelpers.authenticatedAxios.patch(`prescriptions/${prescriptionId}`, cleanObj);
  },

  deletePrescription: (dataObj) => {
    const prescriptionId = dataObj._id || dataObj.id;
    return HttpHelpers.authenticatedAxios.delete(`prescriptions/${prescriptionId}`);
  },

  sendPrescriptionWhatsApp: (prescriptionId, payload = {}) =>
    HttpHelpers.authenticatedAxios.post(`prescriptions/${prescriptionId}/whatsapp`, payload).then((response) => response.data),
};

export default PrescriptionApiEndpoints;
