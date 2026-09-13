import dayjs from 'dayjs';
import { useState } from 'react';

import { useTranslate } from 'src/locales';

export default function usePaymentTableRow({ row }) {
  const { t } = useTranslate();

  const {
    _id,
    id,
    invoice,
    patient,
    amount = 0,
    paymentMethod = 'cash',
    paymentDate,
    notes,
    createdBy,
    createdAt,
    updatedAt,
  } = row || {};

  const [loading, setLoading] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [mousePos, setMousePos] = useState(null);

  const handleContextMenu = (e) => {
    e.preventDefault();
    setMousePos({
      mouseX: e.clientX,
      mouseY: e.clientY,
    });
    setAnchorEl(null);
  };

  const handleIconClick = (e) => {
    setAnchorEl(e.currentTarget);
    setMousePos(null);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setMousePos(null);
  };

  const patientName =
    typeof patient === 'object' && patient !== null ? patient.name : patient || '-';
  const patientPhone =
    typeof patient === 'object' && patient !== null ? patient.phone : '';
  const patientPhoto =
    typeof patient === 'object' && patient !== null ? patient.photo : null;

  const invoiceNumber =
    typeof invoice === 'object' && invoice !== null
      ? invoice.invoiceNumber
      : invoice
        ? `#${String(invoice).substring(0, 8)}`
        : '-';

  const invoiceStatus =
    typeof invoice === 'object' && invoice !== null ? invoice.status : null;

  const dateValue = paymentDate || createdAt;
  const formattedDate =
    dateValue && dayjs(dateValue).isValid() ? dayjs(dateValue).format('DD MMM YYYY') : '-';

  const currency = t('common.currency') || 'EGP';
  const formattedAmount = `${Number(amount || 0).toLocaleString()} ${currency}`;

  const paymentRef = id || _id ? `#${(id || _id).substring((id || _id).length - 8)}` : 'PAY';

  return {
    t,
    id: _id || id,
    paymentRef,
    patientName,
    patientPhone,
    patientPhoto,
    invoiceNumber,
    invoiceStatus,
    amount,
    formattedAmount,
    paymentMethod,
    formattedDate,
    notes,
    createdBy,
    createdAt,
    updatedAt,
    loading,
    setLoading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  };
}
