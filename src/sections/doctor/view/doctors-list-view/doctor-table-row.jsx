import PropTypes from 'prop-types';

import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';

import LoaderOverlay from 'src/components/shared/LoaderOverlay';

import useDoctorTableRow from '../../hooks/use-table-row';
import DoctorDropdownActions from '../../doctor-dropdown-actions';
import { bgcolor } from '@mui/system';
import { usePermission } from 'src/hooks/use-permission';

export default function DoctorTableRow({ row, selected, onEdit, onViewDetails, onDelete }) {
  const { haveAccess } = usePermission('doctors');
  const canViewDetails = haveAccess('viewDetails');

  const {
    t,
    name,
    branchName,
    specialty,
    email,
    phone,
    consultationFee,
    followUpFee,
    workingDays,
    workingHours,
    isActive,
    loading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useDoctorTableRow({ row });

  return (
    <>
      {loading && <LoaderOverlay />}
      <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
        <TableCell
          sx={{ cursor: canViewDetails ? 'pointer' : 'default', fontWeight: 600 }}
          onClick={canViewDetails ? () => onViewDetails(row) : undefined}
        >
          {name || '~'}
        </TableCell>
        <TableCell>
          <Chip
            label={specialty || '~'}
            size="small"
            variant="soft"
            sx={{
              color: 'secondary.main',
              bgColor: 'secondary.light',
            }}
          />
        </TableCell>
        <TableCell>{branchName || '~'}</TableCell>
        {/* <TableCell>{phone || '~'}</TableCell>
        <TableCell>{email || '~'}</TableCell> */}
        <TableCell>
          <Stack spacing={0.25}>
            <Typography variant="caption" color="text.primary" fontWeight={600}>
              {t('doctors.table.consultation_fee')}:{' '}
              {consultationFee !== undefined && consultationFee !== null
                ? `${consultationFee} EGP`
                : '0 EGP'}
            </Typography>
          </Stack>
        </TableCell>
        <TableCell>{workingHours || '~'}</TableCell>
        {/* <TableCell>
          <Stack
            direction="row"
            spacing={0.5}
            alignItems="center"
            flexWrap="wrap"
            sx={{ maxWidth: 180 }}
          >
            {Array.isArray(workingDays) && workingDays.length > 0 ? (
              <>
                <Chip
                  key={workingDays[0]}
                  label={t(`doctors.days.${workingDays[0]}`) || workingDays[0]}
                  size="small"
                  variant="outlined"
                  sx={{ textTransform: 'capitalize', my: 0.25 }}
                />
                {workingDays.length > 1 && (
                  <Typography variant="body2" color="text.secondary" fontWeight={600}>
                    ... (+{workingDays.length - 1})
                  </Typography>
                )}
              </>
            ) : (
              <Typography variant="body2" color="text.secondary">
                ~
              </Typography>
            )}
          </Stack>
        </TableCell> */}
        <TableCell>
          <Chip
            label={
              isActive !== false
                ? t('doctors.status.active') || 'Active'
                : t('doctors.status.inactive') || 'Inactive'
            }
            size="small"
            sx={{
              color: isActive !== false ? 'success.main' : 'error.main',
              bgcolor: isActive !== false ? 'success.light' : 'error.light',
            }}
            variant="soft"
          />
        </TableCell>

        <TableCell align="right">
          <DoctorDropdownActions
            {...{
              row,
              onEdit,
              onViewDetails,
              onDelete,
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

DoctorTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
