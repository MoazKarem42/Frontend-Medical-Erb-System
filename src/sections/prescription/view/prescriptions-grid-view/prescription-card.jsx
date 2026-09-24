import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

import { mainCardStyle } from 'src/shared';

import Iconify from 'src/components/iconify';

import usePrescriptionCard from '../../hooks/use-prescription-card';
import PrescriptionDropdownActions from '../../prescription-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

const PrescriptionCard = ({ row, onEdit, onViewDetails, onDelete, onWhatsApp }) => {
  const { haveAccess } = usePermission('prescriptions');
  const canViewDetails = haveAccess('viewDetails');

  const {
    id,
    formattedDate,
    patientName,
    patientPhone,
    patientPhoto,
    doctorName,
    doctorSpecialty,
    branchName,
    medicines = [],
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = usePrescriptionCard({ row });

  const medCount = Array.isArray(medicines) ? medicines.length : 0;

  return (
    <Box
      onContextMenu={handleContextMenu}
      sx={{
        ...mainCardStyle,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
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
                bgcolor: 'primary.lighter',
                color: 'primary.main',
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
                {patientPhone} {branchName !== '-' && `• ${branchName}`}
              </Typography>
            </Box>
          </Stack>

          <Box sx={{ flexShrink: 0 }}>
            <PrescriptionDropdownActions
              data-action="dropdown"
              {...{
                row,
                onEdit,
                onViewDetails,
                onDelete,
                onWhatsApp,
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
          {/* Date & Ref */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="solar:calendar-date-bold"
              width={16}
              color="info.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" fontWeight={500} noWrap>
              {formattedDate} {id && `• #${id.substring(id.length - 8)}`}
            </Typography>
          </Stack>

          {/* Doctor */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="solar:stethoscope-bold"
              width={16}
              color="primary.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" color="textSecondary" noWrap>
              {doctorName} {doctorSpecialty && `(${doctorSpecialty})`}
            </Typography>
          </Stack>

          {/* Medicines Preview */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="solar:document-medicine-bold"
              width={16}
              color="warning.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" color="textSecondary" noWrap>
              {medCount} {medCount === 1 ? 'Medication' : 'Medications'}
            </Typography>
          </Stack>
        </Stack>
      </Box>

      {/* Footer Badges */}
      <Stack direction="row" spacing={1} flexWrap="wrap" mt={2} alignItems="center">
        {medicines.slice(0, 2).map((med, idx) => (
          <Chip
            key={idx}
            size="small"
            variant="outlined"
            label={`${med.medicineName} (${med.timesPerDay}x)`}
            sx={{ fontSize: 11 }}
          />
        ))}
        {medicines.length > 2 && (
          <Chip
            size="small"
            color="default"
            label={`+${medicines.length - 2} more`}
            sx={{ fontSize: 11 ,  color:"secondary.dark" , bgcolor:"secondary.lighter"}}
          />
        )}
      </Stack>
    </Box>
  );
};

PrescriptionCard.propTypes = {
  row: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onWhatsApp: PropTypes.func,
};

export default PrescriptionCard;
