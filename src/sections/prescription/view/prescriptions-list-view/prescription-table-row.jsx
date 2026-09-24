import PropTypes from 'prop-types';

import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';

import usePrescriptionTableRow from '../../hooks/use-table-row';
import PrescriptionDropdownActions from '../../prescription-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

export default function PrescriptionTableRow({
  row,
  selected,
  onEdit,
  onViewDetails,
  onDelete,
  onWhatsApp,
}) {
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
    medicines,
    loading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = usePrescriptionTableRow({ row });

  const medCount = Array.isArray(medicines) ? medicines.length : 0;
  const firstMed = medCount > 0 ? medicines[0].medicineName : '';

  return (
    <>
      {loading && <LoaderOverlay />}
      <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
        {/* Date & Ref */}
        <TableCell
          sx={{ cursor: canViewDetails ? 'pointer' : 'default' }}
          onClick={canViewDetails ? () => onViewDetails(row) : undefined}
        >
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                borderRadius: 1,
                bgcolor: 'success.lighter',
                color: 'success.main',
              }}
            >
              <Iconify icon="solar:document-medicine-bold" width={20} />
            </Avatar>
            <Stack>
              <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600 }}>
                {formattedDate}
              </Typography>
              {id && (
                <Typography variant="caption" color="text.secondary" noWrap>
                  #{id.substring(id.length - 8)}
                </Typography>
              )}
            </Stack>
          </Stack>
        </TableCell>

        {/* Patient */}
        <TableCell sx={{ cursor: 'pointer' }} onClick={() => onViewDetails(row)}>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Avatar
              src={typeof patientPhoto === 'string' ? patientPhoto : undefined}
              alt={patientName}
              sx={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                bgcolor: 'primary.lighter',
                color: 'primary.main',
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

        {/* Branch */}
        <TableCell>
          <Typography variant="body2" noWrap>
            {branchName}
          </Typography>
        </TableCell>

        {/* Medicines */}
        <TableCell>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Chip
              size="small"
              variant="outlined"
             
              label={`${medCount} Meds`}
              sx={{ fontWeight: 600, fontSize: 11 , color:"secondary.dark" , bgcolor:"secondary.lighter"}}
            />
            {firstMed && (
              <Typography variant="caption"  noWrap sx={{ maxWidth: 120 }}>
                {firstMed}
              </Typography>
            )}
          </Stack>
        </TableCell>

        {/* Actions */}
        <TableCell align="right">
          <PrescriptionDropdownActions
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
        </TableCell>
      </TableRow>
    </>
  );
}

PrescriptionTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onWhatsApp: PropTypes.func,
};
