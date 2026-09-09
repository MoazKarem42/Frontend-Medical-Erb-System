import { useState } from 'react';
import { useTranslate } from 'src/locales';

export default function useUserTableRow({ row }) {
  const { t } = useTranslate();
  const { name, avatar, email, role, isActive , phone } = row;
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

  const statusLabel = isActive ? t('users.status.activated') : t('users.status.deactivated');

  return {
    t,
    name,
    avatar,
    email,
    phone ,
    role,
    isActive,
    loading,
    setLoading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    statusLabel,
  };
}
