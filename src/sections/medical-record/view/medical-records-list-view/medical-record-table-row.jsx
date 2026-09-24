import PropTypes from 'prop-types';

import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';

import useMedicalRecordTableRow from '../../hooks/use-table-row';
import MedicalRecordDropdownActions from '../../medical-record-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

export default function MedicalRecordTableRow({
  row,
  selected,
  onEdit,
  onViewDetails,
  onDelete,
  onRestore,
}) {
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
    formattedVisitDate,
    isPrinted,
    isDeleted,
    attachmentsCount,
    loading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useMedicalRecordTableRow({ row });

  return (
    <>
      {loading && <LoaderOverlay />}
      <TableRow
        onContextMenu={handleContextMenu}
        hover
        selected={selected}
        sx={{
          ...(isDeleted && {
            opacity: 0.7,
            bgcolor: 'action.hover',
          }),
        }}
      >
      

        {/* Patient */}
        <TableCell
          sx={{ cursor: canViewDetails ? 'pointer' : 'default' }}
          onClick={canViewDetails ? () => onViewDetails(row) : undefined}
        >
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Avatar
              src={typeof patientPhoto === 'string' ? patientPhoto : undefined}
              alt={patientName}
              sx={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                bgcolor: 'info.lighter',
                color: 'info.main',
              }}
            >
              <Iconify icon="solar:user-bold" width={18} />
            </Avatar>
            <Stack>
              <Typography variant="subtitle2" noWrap>
                {patientName}
              </Typography>
              {patientPhone && (
                <Typography variant="caption" color="text.secondary" noWrap>
                  {patientPhone}
                </Typography>
              )}
            </Stack>
          </Stack>
        </TableCell>

  {/* Title & Ref */}
        <TableCell sx={{ cursor: 'pointer' }} onClick={() => onViewDetails(row)}>
          <Stack direction="row" alignItems="center" spacing={1.5}>
          
            <Stack>
              <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600, maxWidth: 220 }}>
                {title}
              </Typography>
              {id && (
                <Typography variant="caption" color="text.secondary" noWrap>
                  #{id.substring(id.length - 8)}
                </Typography>
              )}
            </Stack>
          </Stack>
        </TableCell>

        {/* Doctor */}
        <TableCell>
          <Stack>
            <Typography variant="body2" fontWeight={500} noWrap>
              {doctorName}
            </Typography>
            {doctorSpecialty && (
              <Typography variant="caption" color="text.secondary" noWrap>
                {doctorSpecialty}
              </Typography>
            )}
          </Stack>
        </TableCell>

        {/* Clinic & Branch */}
        <TableCell>
          <Stack>
            <Typography variant="body2" noWrap>
              {clinicName}
            </Typography>
            {branchName && branchName !== '-' && (
              <Typography variant="caption" color="text.secondary" noWrap>
                {branchName}
              </Typography>
            )}
          </Stack>
        </TableCell>

        {/* Visit Date */}
        <TableCell>
          <Typography variant="body2" noWrap>
            {formattedVisitDate}
          </Typography>
        </TableCell>

        {/* Attachments */}
       

        {/* Status */}
        <TableCell>
          <Stack direction="row" spacing={0.5} alignItems="center">
            {isDeleted ? (
              <Chip
                size="small"
                label={t('medical_records.table.deleted') || 'Deleted'}
               
                variant="soft"
                sx={{ fontWeight: 600, fontSize: 11 ,
                color:"error.main" ,
                bgcolor:"error.light"
                
                }}
              />
            ) : (
              <Chip
                size="small"
                label={t('medical_records.table.active') || 'Active'}
                
                variant="soft"
                sx={{ fontWeight: 600, fontSize:  10 ,
                  color:"success.main" ,
                  bgcolor: 'success.light',
                 }}
              />
            )}
            {isPrinted && (
              <Chip
                size="small"
                icon={<Iconify icon="solar:printer-bold" width={12} />}
                label={t('medical_records.table.printed') || 'Printed'}
              
                variant="soft"
                sx={{ fontWeight: 600, fontSize: 10 ,
                  color:"info.main" ,
                  bgcolor: 'info.light',
                 }}
              />
            )}
          </Stack>
        </TableCell>

        {/* Actions */}
        <TableCell align="right">
          <MedicalRecordDropdownActions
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
        </TableCell>
      </TableRow>
    </>
  );
}

MedicalRecordTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onRestore: PropTypes.func.isRequired,
};
