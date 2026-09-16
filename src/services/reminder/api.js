import HttpHelpers from '../helpers';

const ReminderApiEndpoints = {
  getAllReminders: (params) =>
    HttpHelpers.authenticatedAxios.get('reminders', { params }).then((response) => response.data),

  getDueReminders: (params) =>
    HttpHelpers.authenticatedAxios.get('reminders/due', { params }).then((response) => response.data),

  getReminderById: (reminderId) =>
    HttpHelpers.authenticatedAxios.get(`reminders/${reminderId}`).then((response) => response.data),

  createReminder: (dataObj) =>
    HttpHelpers.authenticatedAxios.post('reminders', dataObj).then((response) => response.data),

  editReminder: (dataObj) => {
    const reminderId = dataObj._id || dataObj.id;
    const cleanObj = { ...dataObj };
    delete cleanObj._id;
    delete cleanObj.id;

    return HttpHelpers.authenticatedAxios.patch(`reminders/${reminderId}`, cleanObj).then((response) => response.data);
  },

  updateReminderStatus: (reminderId, status) =>
    HttpHelpers.authenticatedAxios.patch(`reminders/${reminderId}/status`, { status }).then((response) => response.data),

  deleteReminder: (dataObj) => {
    const reminderId = typeof dataObj === 'object' ? dataObj._id || dataObj.id : dataObj;
    return HttpHelpers.authenticatedAxios.delete(`reminders/${reminderId}`).then((response) => response.data);
  },

  sendReminderWhatsApp: (reminderId, payload = {}) =>
    HttpHelpers.authenticatedAxios.post(`reminders/${reminderId}/whatsapp`, payload).then((response) => response.data),
};

export default ReminderApiEndpoints;
