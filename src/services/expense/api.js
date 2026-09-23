import HttpHelpers from '../helpers';

const ExpenseApiEndpoints = {
  getAllExpenses: (params) =>
    HttpHelpers.authenticatedAxios.get('expenses', { params }).then((response) => response.data),

  getExpenseSummary: (params) =>
    HttpHelpers.authenticatedAxios.get('expenses/summary', { params }).then((response) => response.data),

  getExpenseById: (expenseId) =>
    HttpHelpers.authenticatedAxios.get(`expenses/${expenseId}`).then((response) => response.data),

  createExpense: (dataObj) => {
    let payload = dataObj;
    let headers = {};

    if (dataObj instanceof FormData) {
      payload = dataObj;
      headers = { 'Content-Type': 'multipart/form-data' };
    }

    return HttpHelpers.authenticatedAxios.post('expenses', payload, { headers });
  },

  editExpense: (expenseIdOrData, optionalPayload) => {
    let expenseId;
    let payload;
    let headers = {};

    if (optionalPayload !== undefined) {
      expenseId =
        typeof expenseIdOrData === 'object'
          ? expenseIdOrData._id || expenseIdOrData.id
          : expenseIdOrData;
      payload = optionalPayload;
    } else if (expenseIdOrData instanceof FormData) {
      expenseId = expenseIdOrData.get('_id') || expenseIdOrData.get('id');
      payload = expenseIdOrData;
      headers = { 'Content-Type': 'multipart/form-data' };
    } else {
      expenseId = expenseIdOrData._id || expenseIdOrData.id;
      const cleanObj = { ...expenseIdOrData };
      delete cleanObj._id;
      delete cleanObj.id;
      payload = cleanObj;
    }

    return HttpHelpers.authenticatedAxios.patch(`expenses/${expenseId}`, payload, { headers });
  },

  deleteExpense: (dataObj) => {
    const expenseId =
      typeof dataObj === 'object' && dataObj !== null ? dataObj._id || dataObj.id : dataObj;
    return HttpHelpers.authenticatedAxios.delete(`expenses/${expenseId}`);
  },
};

export default ExpenseApiEndpoints;
