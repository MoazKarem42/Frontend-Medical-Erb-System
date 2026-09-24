import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

import { mainCardStyle } from 'src/shared';

import Iconify from 'src/components/iconify';

import useMedicalRecordCard from '../../hooks/use-medical-record-card';
import MedicalRecordDropdownActions from '../../medical-record-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

const MedicalRecordCard = ({ row, onEdit, onViewDetails, onDelete, onRestore }) => {
  const { haveAccess } = usePermission('medicalRecords');
  const canViewDetails = haveAccess('viewDetails');

  const {
    t,
    id,
    title,
    patientName,
    patientPhone,
    patientPhoto,
    doctorName,
    doctorSpecialty,
    clinicName,
    branchName,
    diagnosis,
    formattedVisitDate,
    isPrinted,
    isDeleted,
    attachmentsCount,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useMedicalRecordCard({ row });

  return (
    <Box
      onContextMenu={handleContextMenu}
      sx={{
        ...mainCardStyle,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        ...(isDeleted && {
          opacity: 0.75,
          bgcolor: 'action.hover',
        }),
      }}
      p={2}
    >
      <Box>
        {/* Header Section */}
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
          <Stack
            onClick={canViewDetails ? () => onViewDetails(row) : undefined}
            direction="row"
            spacing={1.5}
            sx={{ flex: 1, cursor: canViewDetails ? 'pointer' : 'default', minWidth: 0, alignItems: 'center' }}
          >
            <Avatar
              src={typeof patientPhoto === 'string' ? patientPhoto : undefined}
              alt={patientName}
              sx={{
                width: 44,
                height: 44,
                borderRadius: 1,
                bgcolor: isDeleted ? 'error.lighter' : 'primary.lighter',
                color: isDeleted ? 'error.main' : 'primary.main',
                flexShrink: 0,
              }}
            >
              <Iconify icon="solar:user-bold" width={24} />
            </Avatar>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }} noWrap>
                {patientName}
              </Typography>
              <Typography variant="body2" fontSize={13} color="textSecondary" noWrap>
                {patientPhone} {clinicName !== '-' && `• ${clinicName}`}
                {branchName && branchName !== '-' && ` (${branchName})`}
              </Typography>
            </Box>
          </Stack>

          <Box sx={{ flexShrink: 0 }}>
            <MedicalRecordDropdownActions
              data-action="dropdown"
              {...{
                row,
                onEdit,
                onViewDetails,
                onDelete,
                onRestore,
                anchorEl,
                mousePos,
                handleIconClick,
                handleClose,
              }}
            />
          </Box>
        </Stack>

        {/* Body Details Section */}
        <Stack spacing={1} mt={2}>
          {/* Record Title */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="solar:clipboard-medical-bold"
              width={16}
              color="primary.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" fontWeight={600} noWrap>
              {title}
            </Typography>
          </Stack>

          {/* Date & Ref */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="solar:calendar-date-bold"
              width={16}
              color="info.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" color="textSecondary" noWrap>
              {formattedVisitDate} {id && `• #${id.substring(id.length - 8)}`}
            </Typography>
          </Stack>

          {/* Doctor */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="solar:stethoscope-bold"
              width={16}
              color="secondary.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" color="textSecondary" noWrap>
              {doctorName} {doctorSpecialty && `(${doctorSpecialty})`}
            </Typography>
          </Stack>

          {/* Diagnosis Preview */}
          {diagnosis && (
            <Stack direction="row" alignItems="center" spacing={0.75}>
              <Iconify
                icon="solar:notes-bold"
                width={16}
                color="warning.main"
                sx={{ flexShrink: 0 }}
              />
              <Typography
                variant="body2"
                color="textSecondary"
                noWrap
                sx={{ maxWidth: '100%' }}
              >
                {diagnosis}
              </Typography>
            </Stack>
          )}
        </Stack>
      </Box>

      {/* Footer Badges */}
      <Stack direction="row" spacing={1} flexWrap="wrap" mt={2} alignItems="center">
        <Chip
          size="small"
          variant="outlined"
          icon={<Iconify icon="solar:paperclip-outline" width={14} />}
          label={`${attachmentsCount} ${t('medical_records.table.files') || 'Files'}`}
          sx={{
            fontSize: 11,
            fontWeight: 600,
            color: attachmentsCount > 0 ? 'info.main' : 'text.disabled',
            bgcolor: attachmentsCount > 0 ? 'info.light' : 'transparent',
            borderColor: attachmentsCount > 0 ? 'info.light' : 'divider',
          }}
        />

        {isDeleted ? (
          <Chip
            size="small"
            label={t('medical_records.table.deleted') || 'Deleted'}

            variant="soft"
            sx={{
              fontSize: 11,
              fontWeight: 600,
              bgcolor: 'error.light',
              color: "error.main"
            }}
          />
        ) : (
          <Chip
            size="small"
            label={t('medical_records.table.active') || 'Active'}
         
            variant="soft"
            sx={{
              fontSize: 11, fontWeight: 600 ,
              bgcolor:'success.light',
               color:"success.main"
             }}
          />
        )}

        {isPrinted && (
          <Chip
            size="small"
            icon={<Iconify icon="solar:printer-bold" width={12} />}
            label={t('medical_records.table.printed') || 'Printed'}
      
            variant="soft"
            sx={{ fontSize: 10, fontWeight: 600 , 
               bgcolor:'info.light',
               color:"info.main"
            }}
          />
        )}
      </Stack>
    </Box>
  );
};

MedicalRecordCard.propTypes = {
  row: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onRestore: PropTypes.func.isRequired,
};

export default MedicalRecordCard;
