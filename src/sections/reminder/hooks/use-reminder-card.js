import { useMemo, useCallback } from 'react';

// ----------------------------------------------------------------------

export function useReminderCard({ reminder, onViewDetails, onWhatsApp }) {
  const patientName = useMemo(() => {
    if (!reminder) return '-';
    return typeof reminder.patient === 'object' && reminder.patient !== null
      ? reminder.patient.name
      : reminder.patient || '-';
  }, [reminder]);

  const doctorName = useMemo(() => {
    if (!reminder) return null;
    return typeof reminder.doctor === 'object' && reminder.doctor !== null
      ? reminder.doctor.name
      : reminder.doctor || null;
  }, [reminder]);

  const branchName = useMemo(() => {
    if (!reminder) return null;
    return typeof reminder.branch === 'object' && reminder.branch !== null
      ? reminder.branch.name
      : reminder.branch || null;
  }, [reminder]);

  const isDueOrOverdue = useMemo(() => {
    if (!reminder || reminder.status !== 'pending' || !reminder.reminderDate) return false;
    return new Date(reminder.reminderDate).getTime() <= new Date().setHours(23, 59, 59, 999);
  }, [reminder]);

  const handleViewDetails = useCallback(() => {
    if (onViewDetails && reminder) {
      onViewDetails(reminder);
    }
  }, [onViewDetails, reminder]);

  const handleWhatsApp = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      if (onWhatsApp && reminder) {
        onWhatsApp(reminder);
      }
    },
    [onWhatsApp, reminder]
  );

  return {
    patientName,
    doctorName,
    branchName,
    isDueOrOverdue,
    handleViewDetails,
    handleWhatsApp,
  };
}
