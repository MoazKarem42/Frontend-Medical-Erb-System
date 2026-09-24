import PropTypes from 'prop-types';

import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';

import useServiceTableRow from '../../hooks/use-table-row';
import ServiceDropdownActions from '../../service-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

export default function ServiceTableRow({ row, selected, onEdit, onViewDetails, onDelete }) {
  const { haveAccess } = usePermission('services');
  const canViewDetails = haveAccess('viewDetails');

  const {
    id,
    name,
    categoryName,
    formattedPrice,
    formattedDuration,
    branchName,
    loading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useServiceTableRow({ row });

  return (
    <>
      {loading && <LoaderOverlay />}
      <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
        {/* Service Name & ID */}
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
                bgcolor: 'primary.lighter',
                color: 'primary.main',
              }}
            >
              <Iconify icon="solar:medical-kit-bold" width={20} />
            </Avatar>
            <Stack>
              <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600, maxWidth: 220 }}>
                {name}
              </Typography>
              {id && (
                <Typography variant="caption" color="text.secondary" noWrap>
                  #{id.substring(id.length - 8)}
                </Typography>
              )}
            </Stack>
          </Stack>
        </TableCell>

        {/* Category */}
        <TableCell>
          <Chip
            size="small"
            label={categoryName}
            color="primary.light"
            variant="soft"
            sx={{ fontWeight: 600, fontSize: 11 }}
          />
        </TableCell>

        {/* Branch */}
        <TableCell>
          <Typography variant="body2" noWrap>
            {branchName}
          </Typography>
        </TableCell>

        {/* Price */}
        <TableCell>
          <Typography variant="subtitle2" fontWeight={700} color="success.dark" noWrap>
            {formattedPrice}
          </Typography>
        </TableCell>

        {/* Duration */}
        <TableCell>
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify icon="solar:clock-circle-bold" width={16} color="text.secondary" />
            <Typography variant="body2" color="text.secondary" noWrap>
              {formattedDuration}
            </Typography>
          </Stack>
        </TableCell>

        {/* Actions */}
        <TableCell align="right">
          <ServiceDropdownActions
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

ServiceTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
