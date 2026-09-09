import { useState } from 'react';
import { useTranslate } from 'src/locales';

export default function useClinicCard({ row }) {
  const { t } = useTranslate();
  const { name, email, phone, taxNumber, logo, isActive } = row;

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

  const statusLabel = isActive ? t('clinics.status.activated') : t('clinics.status.deactivated');

  return {
    t,
    name,
    email,
    phone,
    taxNumber,
    logo,
    isActive,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    statusLabel,
  };
}
