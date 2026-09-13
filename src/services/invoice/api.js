import HttpHelpers from '../helpers';

const InvoiceApiEndpoints = {
  getAllInvoices: (params) =>
    HttpHelpers.authenticatedAxios.get('invoices', { params }).then((response) => response.data),

  getInvoiceById: (invoiceId) =>
    HttpHelpers.authenticatedAxios.get(`invoices/${invoiceId}`).then((response) => response.data),

  createInvoice: (dataObj) => HttpHelpers.authenticatedAxios.post('invoices', dataObj),

  editInvoice: (dataObj) => {
    const invoiceId = dataObj._id || dataObj.id;
    const cleanObj = { ...dataObj };
    delete cleanObj._id;
    delete cleanObj.id;
    return HttpHelpers.authenticatedAxios.patch(`invoices/${invoiceId}`, cleanObj);
  },

  deleteInvoice: (dataObj) => {
    const invoiceId =
      typeof dataObj === 'object' && dataObj !== null ? dataObj._id || dataObj.id : dataObj;
    return HttpHelpers.authenticatedAxios.delete(`invoices/${invoiceId}`);
  },
};

export default InvoiceApiEndpoints;
