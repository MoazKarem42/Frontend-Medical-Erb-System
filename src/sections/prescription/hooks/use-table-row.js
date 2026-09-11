import dayjs from 'dayjs';
import { useState } from 'react';

import { useTranslate } from 'src/locales';

export default function usePrescriptionTableRow({ row }) {
  const { t } = useTranslate();
  const {
    _id,
    id,
    patient,
    doctor,
    branch,
    prescriptionDate,
    medicines = [],
    createdAt,
    updatedAt,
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

  const dateValue = prescriptionDate || createdAt;
  const formattedDate =
    dateValue && dayjs(dateValue).isValid() ? dayjs(dateValue).format('DD MMM YYYY') : '-';

  return {
    t,
    id: _id || id,
    formattedDate,
    patientName,
    patientPhone,
    patientPhoto,
    doctorName,
    doctorSpecialty,
    branchName,
    medicines,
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
