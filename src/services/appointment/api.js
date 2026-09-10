import HttpHelpers from '../helpers';

const AppointmentApiEndpoints = {
  getAllAppointments: (params) =>
    HttpHelpers.authenticatedAxios.get('appointments', { params }).then((response) => response.data),

  getAppointmentById: (appointmentId) =>
    HttpHelpers.authenticatedAxios.get(`appointments/${appointmentId}`).then((response) => response.data),

  createAppointment: (dataObj) =>
    HttpHelpers.authenticatedAxios.post('appointments', dataObj),

  editAppointment: (dataObj) => {
    const appointmentId = dataObj._id || dataObj.id;
    const cleanObj = { ...dataObj };
    delete cleanObj._id;
    delete cleanObj.id;

    return HttpHelpers.authenticatedAxios.patch(`appointments/${appointmentId}`, cleanObj);
  },

  deleteAppointment: (dataObj) => {
    const appointmentId = dataObj._id || dataObj.id;
    return HttpHelpers.authenticatedAxios.delete(`appointments/${appointmentId}`);
  },
};

export default AppointmentApiEndpoints;
