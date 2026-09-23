import { useState } from 'react';
import { useSnackbar } from 'notistack';

import { useDebounce } from 'src/hooks/use-debounce';
import { useViewMode } from 'src/hooks/use-view-mode';

import { queryClient } from 'src/utils/react-query';

import { useTranslate } from 'src/locales';
import MedicalRecordApiEndpoints from 'src/services/medical-record/api';

export function useMedicalRecordsView(recordData = null) {
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslate();
  const { view, setView } = useViewMode('list');
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 1000);

  const [filters, setFilters] = useState({
    branch: '',
    patient: '',
    doctor: '',
    date: '',
    isPrinted: '',
    includeDeleted: '',
    deletedOnly: '',
  });

  const [sort, setSort] = useState({
    by: '',
    dir: 'desc',
  });

  const [modal, setModal] = useState({
    type: recordData ? 'details' : null, // 'create' | 'edit' | 'details' | 'filter'
    data: recordData || null,
  });

  const [confirm, setConfirm] = useState({
    type: null, // 'delete' | 'restore' | 'delete_attachment'
    data: null,
  });

  const [loading, setLoading] = useState(false);

  // ---------------- handlers ----------------
  const openModal = (type, data = null) => setModal({ type, data });

  const closeModal = () => setModal({ type: null, data: null });

  const openConfirm = (type, data) => setConfirm({ type, data });

  const closeConfirm = () => setConfirm({ type: null, data: null });

  const updateFilters = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      branch: '',
      patient: '',
      doctor: '',
      date: '',
      isPrinted: '',
      includeDeleted: '',
      deletedOnly: '',
    });
  };

  // ---------------- actions ----------------
  const deleteRecordHandler = async () => {
    try {
      setLoading(true);
      const recordId = confirm.data._id || confirm.data.id;
      await MedicalRecordApiEndpoints.deleteMedicalRecord(recordId);
      enqueueSnackbar(t('medical_records.toast.record_deleted_toast'));
      queryClient.invalidateQueries({ queryKey: ['all-medical-records'] });
      closeConfirm();
    } catch (e) {
      const errorMsg = e?.response?.data?.message || t('common.toast_err');
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const restoreRecordHandler = async () => {
    try {
      setLoading(true);
      const recordId = confirm.data._id || confirm.data.id;
      await MedicalRecordApiEndpoints.restoreMedicalRecord(recordId);
      enqueueSnackbar(t('medical_records.toast.record_restored_toast'));
      queryClient.invalidateQueries({ queryKey: ['all-medical-records'] });
      closeConfirm();
    } catch (e) {
      const errorMsg = e?.response?.data?.message || t('common.toast_err');
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const deleteAttachmentHandler = async () => {
    try {
      setLoading(true);
      const { recordId, attachmentId } = confirm.data;
      await MedicalRecordApiEndpoints.deleteAttachment(recordId, attachmentId);
      enqueueSnackbar(t('medical_records.toast.attachment_deleted_toast'));
      queryClient.invalidateQueries({ queryKey: ['all-medical-records'] });
      queryClient.invalidateQueries({ queryKey: ['medical-record-details'] });

      // If details modal is open with this record, update its attachments list
      if (modal.type === 'details' && (modal.data?._id === recordId || modal.data?.id === recordId)) {
        setModal((prev) => ({
          ...prev,
          data: {
            ...prev.data,
            attachments: (prev.data?.attachments || []).filter(
              (att) => (att._id || att.id) !== attachmentId
            ),
          },
        }));
      }

      closeConfirm();
    } catch (e) {
      const errorMsg = e?.response?.data?.message || t('common.toast_err');
      enqueueSnackbar(errorMsg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return {
    // state
    view,
    searchValue,
    debouncedSearchValue,
    sort,
    modal,
    confirm,
    loading,
    filters,

    // setters
    setView,
    setSearchValue,
    setSort,

    // helpers
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    updateFilters,
    handleClearFilters,

    // actions
    deleteRecordHandler,
    restoreRecordHandler,
    deleteAttachmentHandler,
  };
}
