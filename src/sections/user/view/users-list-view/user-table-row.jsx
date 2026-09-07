// from mui
import Avatar from '@mui/material/Avatar';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
// from libs
import PropTypes from 'prop-types';
// from components
import LoaderOverlay from 'src/components/shared/LoaderOverlay';
import Status from 'src/components/status/Status';
import UseDropdownActions from '../../user-dropdown-actions';
import useUserTableRow from '../../hooks/use-table-row';
// from hooks

// ----------------------------------------------------------------------

export default function UserTableRow({
  row,
  selected,
  onEdit,
  onViewDetails,
  onPassword,
  onPermissions,
  onAssignToGroup,
  onDeactivate,
  onDelete,
  onReactivate,
}) {
  const {
    t,
    name,
    avatar,
    email,
    username,
    is_active,
    loading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    genderLabel,
    statusLabel,
  } = useUserTableRow({ row });

  return (
    <>
      {loading && <LoaderOverlay />}
      <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
        <TableCell
          sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
          onClick={() => onViewDetails(row)}
        >
          <Avatar alt={name} src={avatar ?? '/public/assets/avatar.jpg'} sx={{ mr: 2 }} />
          {username}
        </TableCell>
        <TableCell>{genderLabel}</TableCell>
        <TableCell>{email}</TableCell>

        <TableCell>
          <Status
            status={is_active ? t('common.activated') : t('common.deactivated')}
            labelStatus={statusLabel}
          />
        </TableCell>

        <TableCell align="right">
          <UseDropdownActions
            {...{
              row,
              onEdit,
              onViewDetails,
              onPassword,
              onPermissions,
              onAssignToGroup,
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

UserTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onPassword: PropTypes.func,
  onPermissions: PropTypes.func,
  onAssignToGroup: PropTypes.func,
  onDeactivate: PropTypes.func,
  onDelete: PropTypes.func,
  onReactivate: PropTypes.func,
};
