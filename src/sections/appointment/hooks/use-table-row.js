import dayjs from 'dayjs';
import { useState } from 'react';

import { useTranslate } from 'src/locales';

export default function useAppointmentTableRow({ row }) {
  const { t } = useTranslate();
  const {
    date,
    startTime,
    endTime,
    duration,
    patient,
    doctor,
    branch,
    room,
    type,
    status,
    fee,
    reason,
    notes,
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
  const createdByName =
    typeof createdBy === 'object' && createdBy !== null ? createdBy.name : createdBy || '-';

  const formattedDate = date && dayjs(date).isValid() ? dayjs(date).format('DD MMM YYYY') : date || '-';
  const timeRange = startTime ? `${startTime}${endTime ? ` - ${endTime}` : ''}` : '-';

  return {
    t,
    date,
    formattedDate,
    startTime,
    endTime,
    timeRange,
    duration: duration || 30,
    patientName,
    patientPhone,
    patientPhoto,
    doctorName,
    doctorSpecialty,
    branchName,
    room,
    type: type || 'consultation',
    status: status || 'scheduled',
    fee: fee !== undefined && fee !== null ? fee : '-',
    reason,
    notes,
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
