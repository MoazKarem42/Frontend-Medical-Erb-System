import dayjs from 'dayjs';
import { useState } from 'react';

import { useTranslate } from 'src/locales';

// ----------------------------------------------------------------------

export default function useExpenseTableRow({ row }) {
  const { t } = useTranslate();

  const {
    _id,
    id,
    branch,
    title,
    amount = 0,
    category,
    date,
    paymentMethod,
    description,
    receiptNumber,
    receiptImage,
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

  const branchName =
    typeof branch === 'object' && branch !== null ? branch.name : branch || '-';

  const dateValue = date || createdAt;
  const formattedDate =
    dateValue && dayjs(dateValue).isValid() ? dayjs(dateValue).format('DD MMM YYYY') : '-';

  const currency = t('common.currency') || 'EGP';
  const formattedAmount = `${Number(amount || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${currency}`;

  const expenseRef = id || _id ? `#${(id || _id).substring((id || _id).length - 8)}` : 'EXP';

  const receiptUrl = receiptImage?.url || (typeof receiptImage === 'string' ? receiptImage : null);

  return {
    t,
    id: _id || id,
    expenseRef,
    title,
    branchName,
    amount,
    formattedAmount,
    category,
    paymentMethod,
    formattedDate,
    description,
    receiptNumber,
    receiptUrl,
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
