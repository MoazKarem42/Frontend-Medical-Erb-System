import PropTypes from 'prop-types';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

import LoaderOverlay from 'src/components/shared/LoaderOverlay';
import BranchDropdownActions from '../../branch-dropdown-actions';
import useBranchTableRow from '../../hooks/use-table-row';
import { usePermission } from 'src/hooks/use-permission';

export default function BranchTableRow({ row, selected, onEdit, onViewDetails, onDelete }) {
  const { haveAccess } = usePermission('branches');
  const canViewDetails = haveAccess('viewDetails');

  const {
    t,
    name,
    clinicName,
    email,
    phone,
    address,
    workingDays,
    workingHours,
    loading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useBranchTableRow({ row });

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
        <TableCell>{clinicName || '~'}</TableCell>
        <TableCell>{phone || '~'}</TableCell>
        <TableCell>{email || '~'}</TableCell>
        <TableCell>{address || '~'}</TableCell>
        <TableCell>{workingHours || '~'}</TableCell>
        <TableCell>
          <Stack
            direction="row"
            spacing={0.5}
            alignItems="center"
            flexWrap="wrap"
            sx={{ maxWidth: 200 }}
          >
            {Array.isArray(workingDays) && workingDays.length > 0 ? (
              <>
                <Chip
                  key={workingDays[0]}
                  label={t(`branches.days.${workingDays[0]}`) || workingDays[0]}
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
        </TableCell>

        <TableCell align="right">
          <BranchDropdownActions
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

BranchTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
};
