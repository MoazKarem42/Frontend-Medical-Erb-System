import dayjs from 'dayjs';
import { useState } from 'react';

import { useTranslate } from 'src/locales';

export default function useInvoiceTableRow({ row }) {
  const { t } = useTranslate();

  const {
    _id,
    id,
    invoiceNumber,
    patient,
    doctor,
    branch,
    service,
    price = 0,
    discount = 0,
    total = 0,
    paidAmount = 0,
    remainingAmount = 0,
    status = 'unpaid',
    notes,
    issueDate,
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

  const doctorName =
    typeof doctor === 'object' && doctor !== null ? doctor.name : doctor || '-';
  const doctorSpecialty =
    typeof doctor === 'object' && doctor !== null ? doctor.specialty : '';

  const branchName =
    typeof branch === 'object' && branch !== null ? branch.name : branch || '-';

  const serviceName =
    typeof service === 'object' && service !== null ? service.name : service || '-';

  const dateValue = issueDate || createdAt;
  const formattedDate =
    dateValue && dayjs(dateValue).isValid() ? dayjs(dateValue).format('DD MMM YYYY') : '-';

  const currency = t('common.currency') || 'EGP';
  const formatMoney = (val) => `${Number(val || 0).toLocaleString()} ${currency}`;

  return {
    t,
    id: _id || id,
    invoiceNumber: invoiceNumber || (id || _id ? `#${(id || _id).substring((id || _id).length - 8)}` : 'INV'),
    patientName,
    patientPhone,
    patientPhoto,
    doctorName,
    doctorSpecialty,
    branchName,
    serviceName,
    price,
    discount,
    total,
    paidAmount,
    remainingAmount,
    formattedPrice: formatMoney(price),
    formattedDiscount: formatMoney(discount),
    formattedTotal: formatMoney(total),
    formattedPaid: formatMoney(paidAmount),
    formattedRemaining: formatMoney(remainingAmount),
    status,
    notes,
    formattedDate,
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
