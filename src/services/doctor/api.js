import HttpHelpers from '../helpers';

const DoctorApiEndpoints = {
  getAllDoctors: (params) =>
    HttpHelpers.authenticatedAxios.get('doctors', { params }).then((response) => response.data),

  getDoctorById: (doctorId) =>
    HttpHelpers.authenticatedAxios.get(`doctors/${doctorId}`).then((response) => response.data),

  createDoctor: (dataObj) => HttpHelpers.authenticatedAxios.post('doctors', dataObj),

  editDoctor: (dataObj) => {
    const doctorId = dataObj._id || dataObj.id;
    const payload = { ...dataObj };
    delete payload._id;
    delete payload.id;
    return HttpHelpers.authenticatedAxios.patch(`doctors/${doctorId}`, payload);
  },

  deleteDoctor: (dataObj) => {
    const doctorId = dataObj._id || dataObj.id;
    return HttpHelpers.authenticatedAxios.delete(`doctors/${doctorId}`);
  },
};

export default DoctorApiEndpoints;
