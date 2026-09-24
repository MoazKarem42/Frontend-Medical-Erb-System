// from mui
import Avatar from '@mui/material/Avatar';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
// from libs
import PropTypes from 'prop-types';
// from components
import LoaderOverlay from 'src/components/shared/LoaderOverlay';
import Status from 'src/components/status/Status';
import ClinicDropdownActions from '../../clinic-dropdown-actions';
import useClinicTableRow from '../../hooks/use-table-row';
import { usePermission } from 'src/hooks/use-permission';

export default function ClinicTableRow({
  row,
  selected,
  onEdit,
  onViewDetails,
  onDeactivate,
  onDelete,
  onReactivate,
}) {
  const { haveAccess } = usePermission('clinics');
  const canViewDetails = haveAccess('viewDetails');

  const {
    t,
    name,
    logo,
    email,
    phone,
    taxNumber,
    isActive,
    loading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    statusLabel,
  } = useClinicTableRow({ row });

  return (
    <>
      {loading && <LoaderOverlay />}
      <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
        <TableCell
          sx={{ display: 'flex', alignItems: 'center', cursor: canViewDetails ? 'pointer' : 'default' }}
          onClick={canViewDetails ? () => onViewDetails(row) : undefined}
        >
          <Avatar alt={name} src={logo} sx={{ mr: 2, borderRadius: 1 }}>
            {name?.charAt(0)?.toUpperCase()}
          </Avatar>
          {name || '~'}
        </TableCell>
        <TableCell>{email || '~'}</TableCell>
        <TableCell>{phone || '~'}</TableCell>
        <TableCell>{taxNumber || '~'}</TableCell>

        <TableCell>
          <Status
            status={isActive ? t('clinics.status.activated') : t('clinics.status.deactivated')}
            labelStatus={statusLabel}
          />
        </TableCell>

        <TableCell align="right">
          <ClinicDropdownActions
            {...{
              row,
              onEdit,
              onViewDetails,
              onDeactivate,
              onDelete,
              onReactivate,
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

ClinicTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDeactivate: PropTypes.func,
  onDelete: PropTypes.func,
  onReactivate: PropTypes.func,
};
