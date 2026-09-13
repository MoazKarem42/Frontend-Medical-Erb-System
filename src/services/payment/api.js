import HttpHelpers from '../helpers';

const PaymentApiEndpoints = {
  getAllPayments: (params) =>
    HttpHelpers.authenticatedAxios.get('payments', { params }).then((response) => response.data),

  getPaymentById: (paymentId) =>
    HttpHelpers.authenticatedAxios.get(`payments/${paymentId}`).then((response) => response.data),

  createPayment: (dataObj) => HttpHelpers.authenticatedAxios.post('payments', dataObj),

  editPayment: (dataObj) => {
    const paymentId = dataObj._id || dataObj.id;
    const cleanObj = { ...dataObj };
    delete cleanObj._id;
    delete cleanObj.id;
    return HttpHelpers.authenticatedAxios.patch(`payments/${paymentId}`, cleanObj);
  },

  deletePayment: (dataObj) => {
    const paymentId =
      typeof dataObj === 'object' && dataObj !== null ? dataObj._id || dataObj.id : dataObj;
    return HttpHelpers.authenticatedAxios.delete(`payments/${paymentId}`);
  },
};

export default PaymentApiEndpoints;
