import PropTypes from 'prop-types';

import PrescriptionConfirmDialogs from 'src/sections/prescription/prescription-confirm-dialog';
import PrescriptionDetailsInfoPopup from 'src/sections/prescription/prescription-details-popup';
import PrescriptionWhatsAppDialog from 'src/sections/prescription/prescription-whatsapp-dialog';
import PrescriptionCreateEditPopup from 'src/sections/prescription/prescription-create-edit-popup';
import MedicalRecordConfirmDialogs from 'src/sections/medical-record/medical-record-confirm-dialog';
import MedicalRecordDetailsInfoPopup from 'src/sections/medical-record/medical-record-details-popup';
import MedicalRecordCreateEditPopup from 'src/sections/medical-record/medical-record-create-edit-popup';

import PatientCreateEditPopup from '../patient-create-edit-popup';

export default function PatientDetailsDialogs({
  patient,
  openEditPatient,
  setOpenEditPatient,
  // Records
  recordModal,
  setRecordModal,
  recordConfirm,
  setRecordConfirm,
  recordLoading,
  handleDeleteRecord,
  handleRestoreRecord,
  // Prescriptions
  prescriptionModal,
  setPrescriptionModal,
  prescriptionConfirm,
  setPrescriptionConfirm,
  prescriptionLoading,
  handleDeletePrescription,
  whatsAppDialog,
  setWhatsAppDialog,
  handleOpenWhatsApp,
}) {
  return (
    <>
      {/* 1. Edit Patient Modal */}
      {openEditPatient && (
        <PatientCreateEditPopup
          open={openEditPatient}
          handleClose={() => setOpenEditPatient(false)}
          data={patient}
        />
      )}

      {/* 2. Medical Record Details & Create/Edit Popups */}
      {recordModal.type === 'details' && (
        <MedicalRecordDetailsInfoPopup
          open={Boolean(recordModal.type === 'details')}
          data={recordModal.data}
          handleClose={() => setRecordModal({ type: null, data: null })}
        />
      )}

      {(recordModal.type === 'create' || recordModal.type === 'edit') && (
        <MedicalRecordCreateEditPopup
          open={Boolean(recordModal.type)}
          data={recordModal.data}
          handleClose={() => setRecordModal({ type: null, data: null })}
        />
      )}

      <MedicalRecordConfirmDialogs
        confirm={recordConfirm}
        closeConfirm={() => setRecordConfirm({ type: null, data: null })}
        loading={recordLoading}
        onDelete={handleDeleteRecord}
        onRestore={handleRestoreRecord}
      />

      {/* 3. Prescription Details, Create/Edit & WhatsApp Popups */}
      {prescriptionModal.type === 'details' && (
        <PrescriptionDetailsInfoPopup
          open={Boolean(prescriptionModal.type === 'details')}
          data={prescriptionModal.data}
          handleClose={() => setPrescriptionModal({ type: null, data: null })}
          onWhatsApp={(row) => handleOpenWhatsApp(row)}
        />
      )}

      {(prescriptionModal.type === 'create' || prescriptionModal.type === 'edit') && (
        <PrescriptionCreateEditPopup
          open={Boolean(prescriptionModal.type)}
          data={prescriptionModal.data}
          handleClose={() => setPrescriptionModal({ type: null, data: null })}
        />
      )}

      <PrescriptionConfirmDialogs
        confirm={prescriptionConfirm}
        closeConfirm={() => setPrescriptionConfirm({ type: null, data: null })}
        loading={prescriptionLoading}
        onDelete={handleDeletePrescription}
      />

      <PrescriptionWhatsAppDialog
        open={whatsAppDialog.open}
        handleClose={() => setWhatsAppDialog({ open: false, data: null })}
        data={whatsAppDialog.data}
      />
    </>
  );
}

PatientDetailsDialogs.propTypes = {
  patient: PropTypes.object,
  openEditPatient: PropTypes.bool.isRequired,
  setOpenEditPatient: PropTypes.func.isRequired,
  recordModal: PropTypes.object.isRequired,
  setRecordModal: PropTypes.func.isRequired,
  recordConfirm: PropTypes.object.isRequired,
  setRecordConfirm: PropTypes.func.isRequired,
  recordLoading: PropTypes.bool.isRequired,
  handleDeleteRecord: PropTypes.func.isRequired,
  handleRestoreRecord: PropTypes.func.isRequired,
  prescriptionModal: PropTypes.object.isRequired,
  setPrescriptionModal: PropTypes.func.isRequired,
  prescriptionConfirm: PropTypes.object.isRequired,
  setPrescriptionConfirm: PropTypes.func.isRequired,
  prescriptionLoading: PropTypes.bool.isRequired,
  handleDeletePrescription: PropTypes.func.isRequired,
  whatsAppDialog: PropTypes.object.isRequired,
  setWhatsAppDialog: PropTypes.func.isRequired,
  handleOpenWhatsApp: PropTypes.func.isRequired,
};