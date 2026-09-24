import PropTypes from 'prop-types';

import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';

import usePatientTableRow from '../../hooks/use-table-row';
import PatientDropdownActions from '../../patient-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

export default function PatientTableRow({ row, selected, onEdit, onViewDetails, onDelete }) {
  const { haveAccess } = usePermission('patients');
  const canViewDetails = haveAccess('viewDetails');

  const {
    t,
    name,
    branchName,
    phone,
    email,
    gender,
    nationalId,
    photo,
    loading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = usePatientTableRow({ row });

  return (
    <>
      {loading && <LoaderOverlay />}
      <TableRow
        onContextMenu={handleContextMenu}
        hover
        selected={selected}
      
      >
        <TableCell
          sx={{ fontWeight: 600, cursor: canViewDetails ? 'pointer' : 'default' }}
          onClick={canViewDetails ? () => onViewDetails(row) : undefined}
        >
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Avatar
              src={typeof photo === 'string' ? photo : undefined}
              alt={name}
              sx={{ width: 36, height: 36, borderRadius: 1, bgcolor: 'primary.lighter', color: 'primary.main' }}
            >
              <Iconify icon="solar:users-group-rounded-bold" width={20} />
            </Avatar>
            <Typography variant="subtitle2" noWrap>
              {name || '~'}
            </Typography>
          </Stack>
        </TableCell>
        <TableCell>{branchName || '~'}</TableCell>
        <TableCell>{phone || '~'}</TableCell>
        <TableCell>{email || '~'}</TableCell>
        <TableCell>
          {gender ? (
            <Chip
              label={t(`patients.gender.${gender}`) || gender}
              size="small"
              variant="soft"
         
              sx={{ textTransform: 'capitalize' , 
                color:gender === 'male' ? 'info.main' : 'secondary.main' ,
                bgColor:gender === 'male' ? 'info.light' : 'secondary.light'
              }}
            />
          ) : (
            '~'
          )}
        </TableCell>
    
        
        <TableCell>{nationalId || '~'}</TableCell>

        <TableCell align="right">
          <PatientDropdownActions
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

PatientTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
