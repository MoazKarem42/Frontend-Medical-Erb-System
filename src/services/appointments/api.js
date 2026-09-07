import HttpHelpers from '../helpers';

const AppointmentsApiEndpoints = {
  getAllAppointments: (params) =>
    HttpHelpers.authenticatedAxios
      .get('appointments/list_appointments/', { params })
      .then((response) => response.data),

  getAppointmentsCalendarView: (params) =>
    HttpHelpers.authenticatedAxios
      .get('appointments/get_schedule_view/', { params })
      .then((response) => response.data),

  addAppointment: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('appointments/schedule_appointment/', data);
  },

  updateAppointment: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('appointments/update_appointment/', data);
  },

  deleteAppointment: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('test end point', data);
  },

  cancelAppointment: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('appointments/cancel_appointment/', data);
  },

  getAppointmentDetails: (params) =>
    HttpHelpers.authenticatedAxios
      .get('appointments/view_appointment/', { params })
      .then((response) => response.data),

  resendUtilityConfirmation: (payload) =>
    HttpHelpers.authenticatedAxios
      .post('appointments/resend_utility_confirmation/', payload)
      .then((response) => response?.data),
};

export default AppointmentsApiEndpoints;
