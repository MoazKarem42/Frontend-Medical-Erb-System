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
  invoiceTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00A76F',
    fontFamily: 'Helvetica-Bold',
  },
  invoiceRef: {
    fontSize: 9,
    color: '#637381',
    marginTop: 2,
  },
  statusBadge: {
    marginTop: 4,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
    fontSize: 8,
    fontWeight: 'bold',
    textTransform: 'uppercase',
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
    marginBottom: 16,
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
  colService: {
    width: '46%',
    paddingHorizontal: 8,
  },
  colPrice: {
    width: '16%',
    textAlign: 'right',
  },
  colDiscount: {
    width: '14%',
    textAlign: 'right',
  },
  colTotal: {
    width: '16%',
    textAlign: 'right',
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
  summarySection: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 16,
  },
  summaryCard: {
    width: 220,
    backgroundColor: '#F4F6F8',
    borderRadius: 6,
    padding: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 3,
  },
  summaryRowTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderTopWidth: 1,
    borderTopColor: '#DFE3E8',
    marginTop: 4,
  },
  summaryLabel: {
    fontSize: 9,
    color: '#637381',
  },
  summaryValue: {
    fontSize: 10,
    color: '#212B36',
  },
  summaryTotalLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#212B36',
  },
  summaryTotalValue: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#00A76F',
  },
  notesBox: {
    backgroundColor: '#F4F6F8',
    borderRadius: 6,
    padding: 10,
    marginBottom: 16,
  },
  notesTitle: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#637381',
    textTransform: 'uppercase',
    marginBottom: 3,
  },
  notesText: {
    fontSize: 9,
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

export default function InvoicePDF({ invoice }) {
  if (!invoice) return null;

  const {
    _id,
    id,
    invoiceNumber,
    patient,
    doctor,
    branch,
    service,
    price = 0,
    discount = 0,
    total = 0,
    paidAmount = 0,
    remainingAmount = 0,
    status = 'unpaid',
    notes,
    issueDate,
    createdAt,
  } = invoice;

  const invoiceId = invoiceNumber || _id || id || 'INV';
  const patientName =
    typeof patient === 'object' && patient !== null ? patient.name : patient || '-';
  const patientPhone =
    typeof patient === 'object' && patient !== null ? patient.phone : '';

  const doctorName =
    typeof doctor === 'object' && doctor !== null ? doctor.name : doctor || '-';
  const doctorSpecialty =
    typeof doctor === 'object' && doctor !== null ? doctor.specialty : '';

  const branchName =
    typeof branch === 'object' && branch !== null ? branch.name : branch || '-';

  const serviceName =
    typeof service === 'object' && service !== null ? service.name : service || '-';
  const serviceCategory =
    typeof service === 'object' && service !== null ? service.category : '';

  const dateValue = issueDate || createdAt;
  const formattedDate =
    dateValue && dayjs(dateValue).isValid() ? dayjs(dateValue).format('DD MMM YYYY') : '-';

  const formatCurrency = (val) => `${Number(val || 0).toLocaleString()} EGP`;

  const statusColors = {
    paid: { bg: '#E8F5E9', text: '#2E7D32' },
    partially_paid: { bg: '#FFF8E1', text: '#F57F17' },
    unpaid: { bg: '#FFEBEE', text: '#C62828' },
  };
  const activeStatusColor = statusColors[status] || statusColors.unpaid;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.clinicBrand}>
            <Text style={styles.clinicTitle}>MEDICAL CLINIC</Text>
            <Text style={styles.clinicSubtitle}>Official Patient Invoice & Receipt</Text>
            {branchName !== '-' && <Text style={styles.clinicSubtitle}>Branch: {branchName}</Text>}
          </View>

          <View style={styles.headerRight}>
            <Text style={styles.invoiceTitle}>INVOICE</Text>
            <Text style={styles.invoiceRef}>Invoice #: {invoiceId}</Text>
            <Text style={styles.invoiceRef}>Date: {formattedDate}</Text>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: activeStatusColor.bg },
              ]}
            >
              <Text style={{ color: activeStatusColor.text }}>
                {status.replace('_', ' ').toUpperCase()}
              </Text>
            </View>
          </View>
        </View>

        {/* Patient & Doctor & Branch Meta */}
        <View style={styles.metaContainer}>
          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>Patient Details</Text>
            <Text style={styles.metaValue}>{patientName}</Text>
            {patientPhone && <Text style={styles.metaSubValue}>Tel: {patientPhone}</Text>}
          </View>

          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>Doctor</Text>
            <Text style={styles.metaValue}>{doctorName}</Text>
            {doctorSpecialty && <Text style={styles.metaSubValue}>{doctorSpecialty}</Text>}
          </View>

          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>Branch</Text>
            <Text style={styles.metaValue}>{branchName}</Text>
          </View>
        </View>

        {/* Services Table */}
        <Text style={styles.sectionTitle}>Itemized Services</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <View style={styles.colIndex}>
              <Text style={styles.thText}>#</Text>
            </View>
            <View style={styles.colService}>
              <Text style={styles.thText}>Service Description</Text>
            </View>
            <View style={styles.colPrice}>
              <Text style={styles.thText}>Unit Price</Text>
            </View>
            <View style={styles.colDiscount}>
              <Text style={styles.thText}>Discount</Text>
            </View>
            <View style={styles.colTotal}>
              <Text style={styles.thText}>Amount</Text>
            </View>
          </View>

          <View style={styles.tableRow}>
            <View style={styles.colIndex}>
              <Text style={styles.tdText}>1</Text>
            </View>
            <View style={styles.colService}>
              <Text style={styles.tdBold}>{serviceName}</Text>
              {serviceCategory && (
                <Text style={styles.metaSubValue}>Category: {serviceCategory}</Text>
              )}
            </View>
            <View style={styles.colPrice}>
              <Text style={styles.tdText}>{formatCurrency(price)}</Text>
            </View>
            <View style={styles.colDiscount}>
              <Text style={styles.tdText}>
                {discount > 0 ? `-${formatCurrency(discount)}` : '0 EGP'}
              </Text>
            </View>
            <View style={styles.colTotal}>
              <Text style={styles.tdBold}>{formatCurrency(total)}</Text>
            </View>
          </View>
        </View>

        {/* Financial Summary */}
        <View style={styles.summarySection}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal Price:</Text>
              <Text style={styles.summaryValue}>{formatCurrency(price)}</Text>
            </View>
            {discount > 0 && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Discount:</Text>
                <Text style={styles.summaryValue}>-{formatCurrency(discount)}</Text>
              </View>
            )}
            <View style={styles.summaryRowTotal}>
              <Text style={styles.summaryTotalLabel}>Total Amount:</Text>
              <Text style={styles.summaryTotalValue}>{formatCurrency(total)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Paid Amount:</Text>
              <Text style={[styles.summaryValue, { color: '#2E7D32', fontWeight: 'bold' }]}>
                {formatCurrency(paidAmount)}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Remaining Balance:</Text>
              <Text
                style={[
                  styles.summaryValue,
                  {
                    color: remainingAmount > 0 ? '#C62828' : '#212B36',
                    fontWeight: 'bold',
                  },
                ]}
              >
                {formatCurrency(remainingAmount)}
              </Text>
            </View>
          </View>
        </View>

        {/* Notes Box */}
        {notes ? (
          <View style={styles.notesBox}>
            <Text style={styles.notesTitle}>Invoice Notes</Text>
            <Text style={styles.notesText}>{notes}</Text>
          </View>
        ) : null}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerNote}>Thank you for your visit • Wish you good health</Text>
          <View style={styles.signatureBlock}>
            <Text style={styles.signatureLabel}>Accountant Signature & Stamp</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

InvoicePDF.propTypes = {
  invoice: PropTypes.object.isRequired,
};
