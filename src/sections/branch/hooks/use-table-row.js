import { useState } from 'react';
import { useTranslate } from 'src/locales';

export default function useBranchTableRow({ row }) {
  const { t } = useTranslate();
  const { name, clinic, email, phone, address, workingDays, workStartTime, workEndTime } = row;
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

  const clinicName = typeof clinic === 'object' && clinic !== null ? clinic.name : clinic || '-';

  const workingHours =
    workStartTime && workEndTime
      ? `${workStartTime} - ${workEndTime}`
      : workStartTime || workEndTime || '-';

  return {
    t,
    name,
    clinicName,
    email,
    phone,
    address,
    workingDays,
    workingHours,
    loading,
    setLoading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  };
}
