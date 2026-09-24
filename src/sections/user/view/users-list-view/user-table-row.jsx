// from mui
import Avatar from '@mui/material/Avatar';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
// from libs
import PropTypes from 'prop-types';
// from components
import LoaderOverlay from 'src/components/shared/LoaderOverlay';
import Status from 'src/components/status/Status';
import Iconify from 'src/components/iconify';
import UseDropdownActions from '../../user-dropdown-actions';
import useUserTableRow from '../../hooks/use-table-row';
import { usePermission } from 'src/hooks/use-permission';

export default function UserTableRow({
  row,
  selected,
  onEdit,
  onViewDetails,
  onPassword,
  onDeactivate,
  onDelete,
  onReactivate,
}) {
  const { haveAccess } = usePermission('users');
  const canViewDetails = haveAccess('viewDetails');

  const {
    t,
    name,
    avatar,
    email,
    phone,
    role,
    isActive,
    loading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    statusLabel,
  } = useUserTableRow({ row });

  return (
    <>
      {loading && <LoaderOverlay />}
      <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
        <TableCell
          sx={{ display: 'flex', alignItems: 'center', cursor: canViewDetails ? 'pointer' : 'default' }}
          onClick={canViewDetails ? () => onViewDetails(row) : undefined}
        >
          <Avatar
            alt={name}
            src={typeof avatar === 'string' ? avatar : undefined}
            sx={{
              mr: 2,
              width: 36,
              height: 36,
              borderRadius: 1,
              bgcolor: 'primary.lighter',
              color: 'primary.main',
            }}
          >
            <Iconify icon="solar:user-bold" width={20} />
          </Avatar>
          {name || "~"}
        </TableCell>
        <TableCell>{email || "~"}</TableCell>
        <TableCell>{phone || "~"}</TableCell>
        <TableCell>{role || "~"}</TableCell>

        <TableCell>
          <Status
            status={isActive ? t('common.activated') : t('common.deactivated')}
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
  onDeactivate: PropTypes.func,
  onDelete: PropTypes.func,
  onReactivate: PropTypes.func,
};