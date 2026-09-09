import { useState } from 'react';
import { useTranslate } from 'src/locales';

export default function useUserCard({ row }) {
  const { t } = useTranslate();
  const { name, email, role, avatar, isActive } = row;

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
    email,
    role,
    avatar,
    isActive,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    statusLabel,
  };
}
