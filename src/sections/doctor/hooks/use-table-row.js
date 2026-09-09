import { useState } from 'react';

import { useTranslate } from 'src/locales';

export default function useDoctorTableRow({ row }) {
  const { t } = useTranslate();
  const {
    name,
    branch,
    specialty,
    email,
    phone,
    qualification,
    licenseNumber,
    gender,
    dateOfBirth,
    address,
    bio,
    consultationFee,
    followUpFee,
    workingDays,
    workStartTime,
    workEndTime,
    isActive,
  } = row;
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

  const branchName = typeof branch === 'object' && branch !== null ? branch.name : branch || '-';

  const workingHours =
    workStartTime && workEndTime
      ? `${workStartTime} - ${workEndTime}`
      : workStartTime || workEndTime || '-';

  return {
    t,
    name,
    branchName,
    specialty,
    email,
    phone,
    qualification,
    licenseNumber,
    gender,
    dateOfBirth,
    address,
    bio,
    consultationFee,
    followUpFee,
    workingDays,
    workingHours,
    isActive,
    loading,
    setLoading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  };
}
