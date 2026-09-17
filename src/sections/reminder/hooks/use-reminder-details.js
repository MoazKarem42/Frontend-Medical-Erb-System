import { useMemo } from 'react';
import { fDateTime } from 'src/utils/format-time';

// ----------------------------------------------------------------------

export function useReminderDetails({ data, handleClose, onWhatsApp, onEdit }) {
  const patientName = useMemo(() => {
    if (!data) return '-';
    return typeof data.patient === 'object' && data.patient !== null
      ? data.patient.name
      : data.patient || '-';
  }, [data]);

  const patientPhone = useMemo(() => {
    if (!data) return '-';
    return typeof data.patient === 'object' && data.patient !== null ? data.patient.phone : '-';
  }, [data]);

  const doctorName = useMemo(() => {
    if (!data) return '-';
    return typeof data.doctor === 'object' && data.doctor !== null ? data.doctor.name : data.doctor || '-';
  }, [data]);

  const branchName = useMemo(() => {
    if (!data) return '-';
    return typeof data.branch === 'object' && data.branch !== null ? data.branch.name : data.branch || '-';
  }, [data]);

  const appointmentDetails = useMemo(() => {
    if (!data || !data.appointment) return null;
    return typeof data.appointment === 'object'
      ? `${data.appointment.date ? fDateTime(data.appointment.date) : ''} (${data.appointment.type || 'Appointment'})`
      : null;
  }, [data]);

  const statusColor = useMemo(() => {
    if (!data) return 'warning';
    if (data.status === 'sent') return 'success';
    if (data.status === 'cancelled') return 'error';
    return 'warning';
  }, [data]);

  const handleWhatsApp = () => {
    if (handleClose) handleClose();
    if (onWhatsApp && data) onWhatsApp(data);
  };

  const handleEdit = () => {
    if (handleClose) handleClose();
    if (onEdit && data) onEdit(data);
  };

  return {
    patientName,
    patientPhone,
    doctorName,
    branchName,
    appointmentDetails,
    statusColor,
    handleWhatsApp,
    handleEdit,
  };
}
