import dayjs from 'dayjs';
import React from 'react';
import PropTypes from 'prop-types';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 36,
    fontSize: 10,
    fontFamily: 'Helvetica',
    color: '#212B36',
    backgroundColor: '#FFFFFF',
    lineHeight: 1.5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomWidth: 2,
    borderBottomColor: '#00A76F',
    paddingBottom: 14,
    marginBottom: 18,
  },
  clinicBrand: {
    flexDirection: 'column',
  },
  clinicTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00A76F',
    letterSpacing: 0.5,
  },
  clinicSubtitle: {
    fontSize: 9,
    color: '#637381',
    marginTop: 2,
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  rxSymbol: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#00A76F',
    fontFamily: 'Helvetica-Bold',
  },
  prescriptionRef: {
    fontSize: 9,
    color: '#637381',
    marginTop: 2,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F4F6F8',
    borderRadius: 6,
    padding: 12,
    marginBottom: 18,
  },
  metaBlock: {
    flex: 1,
  },
  metaLabel: {
    fontSize: 8,
    color: '#637381',
    textTransform: 'uppercase',
    fontWeight: 'bold',
    marginBottom: 3,
  },
  metaValue: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#212B36',
  },
  metaSubValue: {
    fontSize: 9,
    color: '#637381',
    marginTop: 1,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#212B36',
    marginBottom: 8,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#DFE3E8',
  },
  table: {
    borderWidth: 1,
    borderColor: '#DFE3E8',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F4F6F8',
    borderBottomWidth: 1,
    borderBottomColor: '#DFE3E8',
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#F4F6F8',
    paddingVertical: 9,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  colIndex: {
    width: '8%',
    textAlign: 'center',
  },
  colMedicine: {
    width: '62%',
    paddingHorizontal: 8,
  },
  colFrequency: {
    width: '30%',
    textAlign: 'center',
  },
  thText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#637381',
    textTransform: 'uppercase',
  },
  tdText: {
    fontSize: 10,
    color: '#212B36',
  },
  tdBold: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#212B36',
  },
  footer: {
    position: 'absolute',
    bottom: 36,
    left: 36,
    right: 36,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#DFE3E8',
    paddingTop: 16,
  },
  footerNote: {
    fontSize: 9,
    color: '#919EAB',
    fontStyle: 'italic',
  },
  signatureBlock: {
    width: 160,
    borderTopWidth: 1,
    borderTopColor: '#637381',
    paddingTop: 4,
    alignItems: 'center',
  },
  signatureLabel: {
    fontSize: 9,
    color: '#637381',
  },
});

export default function PrescriptionPDF({ prescription }) {
  if (!prescription) return null;

  const {
    _id,
    id,
    patient,
    doctor,
    branch,
    prescriptionDate,
    createdAt,
    medicines = [],
  } = prescription;

  const prescriptionId = _id || id || '';
  const patientName = typeof patient === 'object' && patient !== null ? patient.name : patient || '-';
  const patientPhone = typeof patient === 'object' && patient !== null ? patient.phone : '';
  const doctorName = typeof doctor === 'object' && doctor !== null ? doctor.name : doctor || '-';
  const doctorSpecialty = typeof doctor === 'object' && doctor !== null ? doctor.specialty : '';
  const branchName = typeof branch === 'object' && branch !== null ? branch.name : branch || '-';

  const dateValue = prescriptionDate || createdAt;
  const formattedDate = dateValue && dayjs(dateValue).isValid()
    ? dayjs(dateValue).format('DD MMM YYYY')
    : '-';

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.clinicBrand}>
            <Text style={styles.clinicTitle}>MEDICAL CLINIC</Text>
            <Text style={styles.clinicSubtitle}>Prescription & Treatment Orders</Text>
            {branchName !== '-' && <Text style={styles.clinicSubtitle}>Branch: {branchName}</Text>}
          </View>

          <View style={styles.headerRight}>
            <Text style={styles.rxSymbol}>Rx</Text>
            <Text style={styles.prescriptionRef}>Date: {formattedDate}</Text>
            {prescriptionId && (
              <Text style={styles.prescriptionRef}>Ref: #{prescriptionId.substring(prescriptionId.length - 8)}</Text>
            )}
          </View>
        </View>

        {/* Patient & Doctor Information */}
        <View style={styles.metaContainer}>
          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>Patient Details</Text>
            <Text style={styles.metaValue}>{patientName}</Text>
            {patientPhone && <Text style={styles.metaSubValue}>Tel: {patientPhone}</Text>}
          </View>

          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>Prescribing Doctor</Text>
            <Text style={styles.metaValue}>{doctorName}</Text>
            {doctorSpecialty && <Text style={styles.metaSubValue}>{doctorSpecialty}</Text>}
          </View>
        </View>

        {/* Prescribed Medicines Table */}
        <Text style={styles.sectionTitle}>Prescribed Medications</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <View style={styles.colIndex}>
              <Text style={styles.thText}>#</Text>
            </View>
            <View style={styles.colMedicine}>
              <Text style={styles.thText}>Medicine Name</Text>
            </View>
            <View style={styles.colFrequency}>
              <Text style={styles.thText}>Dosage / Frequency</Text>
            </View>
          </View>

          {medicines && medicines.length > 0 ? (
            medicines.map((med, index) => (
              <View key={index} style={styles.tableRow}>
                <View style={styles.colIndex}>
                  <Text style={styles.tdText}>{index + 1}</Text>
                </View>
                <View style={styles.colMedicine}>
                  <Text style={styles.tdBold}>{med.medicineName || '-'}</Text>
                </View>
                <View style={styles.colFrequency}>
                  <Text style={styles.tdText}>
                    {med.timesPerDay ? `${med.timesPerDay} time(s) daily` : '-'}
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.tableRow}>
              <View style={{ width: '100%', textAlign: 'center', paddingVertical: 10 }}>
                <Text style={styles.tdText}>No medicines listed</Text>
              </View>
            </View>
          )}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerNote}>Wish you a speedy recovery! • Get well soon</Text>
          <View style={styles.signatureBlock}>
            <Text style={styles.signatureLabel}>Doctor Signature & Stamp</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

PrescriptionPDF.propTypes = {
  prescription: PropTypes.object.isRequired,
};
