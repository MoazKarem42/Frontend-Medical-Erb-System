import { useState } from 'react';

import { useTranslate } from 'src/locales';

export default function useServiceTableRow({ row }) {
  const { t } = useTranslate();
  const { _id, id, name, description, category, price, duration, branch, createdAt, updatedAt } =
    row || {};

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

  const categoryName = category ? t(`services.categories.${category}`) || category : 'general';

  const formattedPrice =
    typeof price === 'number'
      ? `${price.toLocaleString()} ${t('common.currency') || 'EGP'}`
      : `${price || 0} ${t('common.currency') || 'EGP'}`;

  const formattedDuration = `${duration || 30} ${t('services.table.minutes', { count: duration || 30 }) || 'mins'}`;

  return {
    t,
    id: _id || id,
    name: name || '-',
    description: description || '',
    category: category || 'general',
    categoryName,
    price: price || 0,
    formattedPrice,
    duration: duration || 30,
    formattedDuration,
    branchName,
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
