import dayjs from 'dayjs';
import i18next from 'i18next';
import { useSnackbar } from 'notistack';
import { useMemo, useState, useCallback } from 'react';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import { useGetPatientById, useGetPatientStatement } from 'src/services/patient/queries';
import PrescriptionApiEndpoints from 'src/services/prescription/api';
import MedicalRecordApiEndpoints from 'src/services/medical-record/api';
import { useGetAllPrescriptions } from 'src/services/prescription/queries';
import { useGetAllMedicalRecords } from 'src/services/medical-record/queries';
import { usePermission } from 'src/hooks/use-permission';

export function usePatientDetails(id) {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();

  const { haveAccess: haveAccessMedicalRecords } = usePermission('medicalRecords');
  const { haveAccess: haveAccessPrescriptions } = usePermission('prescriptions');
  const { haveAccess: haveAccessInvoices } = usePermission('invoices');
  const { haveAccess: haveAccessPayments } = usePermission('payments');

  const canViewMedicalRecords = haveAccessMedicalRecords('view');
  const canViewPrescriptions = haveAccessPrescriptions('view');
  const canViewStatement = haveAccessInvoices('view') || haveAccessPayments('view');

  // Active Tab: 0 = Medical Records, 1 = Prescriptions, 2 = Statement
  const initialTab = canViewMedicalRecords ? 0 : canViewPrescriptions ? 1 : canViewStatement ? 2 : 0;
  const [currentTab, setCurrentTab] = useState(initialTab);

  // Edit Patient Modal state
  const [openEditPatient, setOpenEditPatient] = useState(false);

  // Medical Record Modals state
  const [recordModal, setRecordModal] = useState({ type: null, data: null });
  const [recordConfirm, setRecordConfirm] = useState({ type: null, data: null });
  const [recordLoading, setRecordLoading] = useState(false);

  // Prescription Modals state
  const [prescriptionModal, setPrescriptionModal] = useState({ type: null, data: null });
  const [prescriptionConfirm, setPrescriptionConfirm] = useState({ type: null, data: null });
  const [prescriptionLoading, setPrescriptionLoading] = useState(false);
  const [whatsAppDialog, setWhatsAppDialog] = useState({ open: false, data: null });

  // 1. Fetch Patient Data
  const {
    isLoading: isLoadingPatient,
    data: patientResponse,
    error: patientError,
  } = useGetPatientById(i18next.language, id, Boolean(id));

  const patient = useMemo(() => {
    if (!patientResponse) return null;
    return patientResponse?.data || patientResponse;
  }, [patientResponse]);

  // 2. Fetch Medical Records
  const { isLoading: isLoadingRecords, data: recordsResponse } = useGetAllMedicalRecords(
    i18next.language,
    Boolean(id) && canViewMedicalRecords,
    { patient: id, limit: 100 }
  );

  const records = useMemo(() => {
    if (!recordsResponse) return [];
    if (Array.isArray(recordsResponse?.data?.data)) return recordsResponse.data.data;
    if (Array.isArray(recordsResponse?.data)) return recordsResponse.data;
    return [];
  }, [recordsResponse]);

  // 3. Fetch Prescriptions
  const { isLoading: isLoadingPrescriptions, data: prescriptionsResponse } = useGetAllPrescriptions(
    i18next.language,
    Boolean(id) && canViewPrescriptions,
    { patient: id, limit: 100 }
  );

  const prescriptions = useMemo(() => {
    if (!prescriptionsResponse) return [];
    if (Array.isArray(prescriptionsResponse?.data?.data)) return prescriptionsResponse.data.data;
    if (Array.isArray(prescriptionsResponse?.data)) return prescriptionsResponse.data;
    return [];
  }, [prescriptionsResponse]);

  // 4. Fetch Patient Statement
  const {
    isLoading: isLoadingStatement,
    data: statementResponse,
    error: statementError,
  } = useGetPatientStatement(i18next.language, id, Boolean(id) && canViewStatement);

  const statementData = useMemo(() => {
    if (!statementResponse) return null;
    return statementResponse?.data || statementResponse;
  }, [statementResponse]);

  const statementSummary = useMemo(() => {
    if (!statementData) {
      return { totalBilled: 0, totalPaid: 0, balanceDue: 0 };
    }
    const summary = statementData?.summary || statementData;
    const totalBilled = Number(summary?.totalBilled ?? summary?.total_billed ?? 0);
    const totalPaid = Number(summary?.totalPaid ?? summary?.total_paid ?? 0);
    const balanceDue = Number(
      summary?.balanceDue ??
        summary?.balance_due ??
        summary?.remainingAmount ??
        summary?.remaining ??
        totalBilled - totalPaid
    );
    return { totalBilled, totalPaid, balanceDue };
  }, [statementData]);

  const statementTransactions = useMemo(() => {
    if (!statementData) return [];
    const list =
      statementData?.transactions ||
      statementData?.items ||
      (Array.isArray(statementData) ? statementData : []);
    if (!Array.isArray(list)) return [];

    return [...list].sort((a, b) => {
      const dateA = new Date(a.date || a.createdAt || a.transactionDate || 0).getTime();
      const dateB = new Date(b.date || b.createdAt || b.transactionDate || 0).getTime();
      return dateB - dateA;
    });
  }, [statementData]);

  // Formatted data
  const branchName =
    typeof patient?.branch === 'object' && patient?.branch !== null
      ? patient.branch.name
      : patient?.branch || '-';

  const createdByName =
    typeof patient?.createdBy === 'object' && patient?.createdBy !== null
      ? patient.createdBy.name
      : patient?.createdBy || '-';

  const age =
    patient?.dateOfBirth && dayjs(patient.dateOfBirth).isValid()
      ? `${dayjs().diff(dayjs(patient.dateOfBirth), 'year')} y/o`
      : '-';

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  };

  // --- Handlers: Medical Record Actions ---
  const handleViewRecord = useCallback((row) => {
    setRecordModal({ type: 'details', data: row });
  }, []);

  const handleEditRecord = useCallback((row) => {
    setRecordModal({ type: 'edit', data: row });
  }, []);

  const handleCreateRecord = useCallback(() => {
    setRecordModal({ type: 'create' });
  }, [id]);

  const handleDeleteRecordConfirm = useCallback((row) => {
    setRecordConfirm({ type: 'delete', data: row });
  }, []);

  const handleRestoreRecord = useCallback(
    async (row) => {
      try {
        setRecordLoading(true);
        const recordId = row?._id || row?.id;
        await MedicalRecordApiEndpoints.restoreMedicalRecord(recordId);
        enqueueSnackbar(t('medical_records.toast.record_restored_toast') || 'Record restored');
        queryClient.invalidateQueries({ queryKey: ['all-medical-records'] });
      } catch (err) {
        enqueueSnackbar(err?.response?.data?.message || t('common.toast_err'), {
          variant: 'error',
        });
      } finally {
        setRecordLoading(false);
      }
    },
    [enqueueSnackbar, t]
  );

  const handleDeleteRecord = useCallback(async () => {
    try {
      setRecordLoading(true);
      const recordId = recordConfirm.data?._id || recordConfirm.data?.id;
      await MedicalRecordApiEndpoints.deleteMedicalRecord(recordId);
      enqueueSnackbar(t('medical_records.toast.record_deleted_toast') || 'Record deleted');
      queryClient.invalidateQueries({ queryKey: ['all-medical-records'] });
      setRecordConfirm({ type: null, data: null });
    } catch (err) {
      enqueueSnackbar(err?.response?.data?.message || t('common.toast_err'), { variant: 'error' });
    } finally {
      setRecordLoading(false);
    }
  }, [recordConfirm.data, enqueueSnackbar, t]);

  // --- Handlers: Prescription Actions ---
  const handleViewPrescription = useCallback((row) => {
    setPrescriptionModal({ type: 'details', data: row });
  }, []);

  const handleEditPrescription = useCallback((row) => {
    setPrescriptionModal({ type: 'edit', data: row });
  }, []);

  const handleCreatePrescription = useCallback(() => {
    setPrescriptionModal({ type: 'create' });
  }, [id]);

  const handleDeletePrescriptionConfirm = useCallback((row) => {
    setPrescriptionConfirm({ type: 'delete', data: row });
  }, []);

  const handleOpenWhatsApp = useCallback((row) => {
    setWhatsAppDialog({ open: true, data: row });
  }, []);

  const handleDeletePrescription = useCallback(async () => {
    try {
      setPrescriptionLoading(true);

      await PrescriptionApiEndpoints.deletePrescription(prescriptionConfirm.data);
      enqueueSnackbar(
        t('prescriptions.toast.prescription_deleted_toast') || 'Prescription deleted'
      );
      queryClient.invalidateQueries({ queryKey: ['all-prescriptions'] });
      setPrescriptionConfirm({ type: null, data: null });
    } catch (err) {
      enqueueSnackbar(err?.response?.data?.message || t('common.toast_err'), { variant: 'error' });
    } finally {
      setPrescriptionLoading(false);
    }
  }, [prescriptionConfirm.data, enqueueSnackbar, t]);

  return {
    t,
    currentTab,
    setCurrentTab,
    canViewMedicalRecords,
    canViewPrescriptions,
    canViewStatement,
    openEditPatient,
    setOpenEditPatient,
    // Patient Data
    patient,
    isLoadingPatient,
    patientError,
    branchName,
    createdByName,
    age,
    formatDate,
    // Records Data & Modals
    records,
    isLoadingRecords,
    recordModal,
    setRecordModal,
    recordConfirm,
    setRecordConfirm,
    recordLoading,
    handleViewRecord,
    handleEditRecord,
    handleCreateRecord,
    handleDeleteRecordConfirm,
    handleRestoreRecord,
    handleDeleteRecord,
    // Prescriptions Data & Modals
    prescriptions,
    isLoadingPrescriptions,
    prescriptionModal,
    setPrescriptionModal,
    prescriptionConfirm,
    setPrescriptionConfirm,
    prescriptionLoading,
    whatsAppDialog,
    setWhatsAppDialog,
    handleViewPrescription,
    handleEditPrescription,
    handleCreatePrescription,
    handleDeletePrescriptionConfirm,
    handleOpenWhatsApp,
    handleDeletePrescription,
    // Statement Data
    statementSummary,
    statementTransactions,
    isLoadingStatement,
    statementError,
  };
}
