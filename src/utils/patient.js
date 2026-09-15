export const formatCurrency = (val) =>
  `${Number(val || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} EGP`;

export const getEntityName = (entity) => {
  if (!entity) return null;
  if (typeof entity === 'string') return entity;
  if (typeof entity === 'object') return entity.name || entity.title || entity.label || null;
  return String(entity);
};

export const getServicesDisplay = (item) => {
  if (Array.isArray(item.services) && item.services.length > 0) {
    return item.services.map(getEntityName).filter(Boolean).join(', ');
  }
  if (Array.isArray(item.items) && item.items.length > 0) {
    return item.items.map(getEntityName).filter(Boolean).join(', ');
  }
  return getEntityName(item.service) || getEntityName(item.serviceName) || null;
};

export const getLinkedInvoice = (invoice, invoiceNumber) => {
  if (typeof invoice === 'string') return invoice;
  if (typeof invoice === 'object' && invoice !== null) {
    return invoice.referenceNumber || invoice.invoiceNumber || invoice.code || invoice.name || null;
  }
  return typeof invoiceNumber === 'string' ? invoiceNumber : null;
};

export const getRefNumber = (item, index) => {
  const raw =
    item.referenceNumber ||
    item.invoiceNumber ||
    item.paymentNumber ||
    item.receiptNumber ||
    item.code;

  if (raw) {
    if (typeof raw === 'string' || typeof raw === 'number') return String(raw);
    if (typeof raw === 'object') {
      const val = raw.name || raw.number || raw.code || raw._id;
      if (val) return String(val);
    }
  }

  const { _id, id: itemId } = item;
  let id = null;
  if (typeof _id === 'string') {
    id = _id;
  } else if (typeof itemId === 'string') {
    id = itemId;
  }

  return id ? `#${id.slice(-6).toUpperCase()}` : `#${index + 1}`;
};

export const getNotes = (item) => {
  const noteVal = item.notes || item.description || item.reason;
  if (!noteVal) return null;
  if (typeof noteVal === 'string') return noteVal;
  if (typeof noteVal === 'object') return noteVal.name || noteVal.text || noteVal.title || null;
  return String(noteVal);
};

export const getStatus = (statusVal) => {
  if (!statusVal) return null;
  if (typeof statusVal === 'string') return statusVal.toLowerCase();
  if (typeof statusVal === 'object') {
    const val = statusVal.name || statusVal.value || statusVal.label;
    return val ? String(val).toLowerCase() : null;
  }
  return String(statusVal).toLowerCase();
};

export const getStatusColor = (status) => {
  const s = status ? status.replace(/[\s-]/g, '_') : '';
  if (s === 'paid') return 'success';
  if (s === 'partially_paid' || s === 'partial') return 'warning';
  if (s === 'pending') return 'info';
  return 'error';
};
