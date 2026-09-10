import dayjs from 'dayjs';
import { useState } from 'react';

import { useTranslate } from 'src/locales';

export default function usePatientTableRow({ row }) {
  const { t } = useTranslate();
  const {
    name,
    branch,
    phone,
    email,
    gender,
    dateOfBirth,
    maritalStatus,
    nationalId,
    address,
    notes,
    photo,
    createdBy,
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
  const createdByName =
    typeof createdBy === 'object' && createdBy !== null ? createdBy.name : createdBy || '-';

  const age = dateOfBirth && dayjs(dateOfBirth).isValid()
    ? `${dayjs().diff(dayjs(dateOfBirth), 'year')} y/o`
    : '-';

  return {
    t,
    name,
    branchName,
    phone,
    email,
    gender,
    dateOfBirth,
    age,
    maritalStatus,
    nationalId,
    address,
    notes,
    photo,
    createdByName,
    loading,
    setLoading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  };
}
