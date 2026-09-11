import dayjs from 'dayjs';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

export default function MedicalRecordDetailsInfoPopup({
  handleClose,
  open,
  data = {},
  onDeleteAttachmentConfirm,
}) {
  const { t } = useTranslate();

  const {
    _id,
    id,
    patient,
    doctor,
    clinic,
    branch,
    appointment,
    title,
    diagnosis,
    note,
    visitDate,
    isPrinted,
    isDeleted,
    deletedAt,
    attachments = [],
    createdAt,
  } = data;

  const recordId = _id || id;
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

  const clinicName =
    typeof clinic === 'object' && clinic !== null ? clinic.name : clinic || '-';
  const branchName =
    typeof branch === 'object' && branch !== null ? branch.name : branch || '-';

  const dateValue = visitDate || createdAt;
  const formattedVisitDate =
    dateValue && dayjs(dateValue).isValid() ? dayjs(dateValue).format('DD MMMM YYYY') : '-';

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  };

  return (
    <PopupModal
      width="large"
      title={t('medical_records.details.title') || 'Medical Record Details'}
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={2.5}>
        {/* Header Section */}
        <Stack spacing={2} direction="row" alignItems="center">
          <Avatar
            src={typeof patientPhoto === 'string' ? patientPhoto : undefined}
            alt={patientName}
            sx={{
              width: 56,
              height: 56,
              borderRadius: 2,
              bgcolor: 'primary.lighter',
              color: 'primary.main',
            }}
          >
            <Iconify icon="solar:clipboard-medical-bold" width={32} />
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap">
              <Typography variant="h6">{patientName}</Typography>
              <Chip
                size="small"
                label={isDeleted ? t('medical_records.table.deleted') : t('medical_records.table.active')}
                color={isDeleted ? 'error' : 'success'}
                sx={{ fontWeight: 600 }}
              />
              <Chip
                size="small"
                variant="outlined"
                label={isPrinted ? t('medical_records.details.printed') : t('medical_records.details.not_printed')}
                color={isPrinted ? 'info' : 'default'}
              />
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {patientPhone} {clinicName !== '-' && `• ${clinicName}`} {branchName !== '-' && `(${branchName})`}
            </Typography>
          </Box>
        </Stack>

        <Divider />

        {/* Record Overview */}
        <Stack spacing={1.5}>
          {title && (
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('medical_records.table.record')}:
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                {title}
              </Typography>
            </Stack>
          )}

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('medical_records.table.doctor')}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {doctorName} {doctorSpecialty && `(${doctorSpecialty})`}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('medical_records.table.clinic')}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {clinicName} {branchName !== '-' && `• ${branchName}`}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('medical_records.table.visit_date')}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formattedVisitDate}
            </Typography>
          </Stack>

          {appointment && (
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('medical_records.form.appointment')}:
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                #{typeof appointment === 'object' ? (appointment._id || appointment.id) : appointment}
              </Typography>
            </Stack>
          )}

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('medical_records.details.created_at')}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(createdAt)}
            </Typography>
          </Stack>

          {isDeleted && deletedAt && (
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="error.main">
                {t('medical_records.details.deleted_at')}:
              </Typography>
              <Typography variant="body2" fontWeight={500} color="error.main">
                {formatDate(deletedAt)}
              </Typography>
            </Stack>
          )}
        </Stack>

        {/* Diagnosis Block */}
        {diagnosis && (
          <Box>
            <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 0.5 }}>
              {t('medical_records.details.diagnosis')}:
            </Typography>
            <Card variant="outlined" sx={{ p: 1.5, bgcolor: 'background.neutral' }}>
              <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                {diagnosis}
              </Typography>
            </Card>
          </Box>
        )}

        {/* Notes Block */}
        {note && (
          <Box>
            <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 0.5 }}>
              {t('medical_records.details.notes')}:
            </Typography>
            <Card variant="outlined" sx={{ p: 1.5, bgcolor: 'background.neutral' }}>
              <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                {note}
              </Typography>
            </Card>
          </Box>
        )}

        {/* Attachments Section */}
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1.5 }}>
            {t('medical_records.details.attachments')} ({attachments.length})
          </Typography>

          {attachments.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              {t('medical_records.details.no_attachments')}
            </Typography>
          ) : (
            <Stack spacing={1}>
              {attachments.map((att) => {
                const attId = att._id || att.id;
                const isPdf = att.fileType?.includes('pdf') || String(att.url).toLowerCase().endsWith('.pdf');

                return (
                  <Card
                    key={attId}
                    variant="outlined"
                    sx={{
                      p: 1.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      bgcolor: 'background.neutral',
                    }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0, flex: 1 }}>
                      <Iconify
                        icon={isPdf ? 'solar:document-bold' : 'solar:gallery-bold'}
                        width={28}
                        color={isPdf ? 'error.main' : 'primary.main'}
                      />
                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Typography variant="subtitle2" noWrap>
                          {att.fileName || att.name || 'Attachment'}
                        </Typography>
                        {att.url && (
                          <Typography
                            component="a"
                            href={att.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="caption"
                            color="info.main"
                            sx={{ textDecoration: 'underline', display: 'block' }}
                          >
                            {t('medical_records.details.download_file')}
                          </Typography>
                        )}
                      </Box>
                    </Stack>

                    {onDeleteAttachmentConfirm && (
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() =>
                          onDeleteAttachmentConfirm({
                            recordId,
                            attachmentId: attId,
                          })
                        }
                        title={t('medical_records.details.delete_attachment')}
                      >
                        <Iconify icon="solar:trash-bin-trash-bold" width={18} />
                      </IconButton>
                    )}
                  </Card>
                );
              })}
            </Stack>
          )}
        </Box>

        {/* Close Button */}
        <Stack direction="row" justifyContent="flex-end" sx={{ pt: 2 }}>
          <Button variant="contained" onClick={handleClose}>
            {t('common.cancel')}
          </Button>
        </Stack>
      </Stack>
    </PopupModal>
  );
}

MedicalRecordDetailsInfoPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onDeleteAttachmentConfirm: PropTypes.func,
};
