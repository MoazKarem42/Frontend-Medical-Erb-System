import PropTypes from 'prop-types';

import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';

import useInvoiceTableRow from '../../hooks/use-table-row';
import InvoiceDropdownActions from '../../invoice-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

export default function InvoiceTableRow({
  row,
  selected,
  onEdit,
  onViewDetails,
  onDelete,
}) {
  const { haveAccess } = usePermission('invoices');
  const canViewDetails = haveAccess('viewDetails');

  const {
    t,
    invoiceNumber,
    formattedDate,
    patientName,
    patientPhone,
    patientPhoto,
    branchName,
    serviceName,
    formattedTotal,
    formattedPaid,
    formattedRemaining,
    remainingAmount,
    status,
    loading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useInvoiceTableRow({ row });

  const getStatusStyles = (val) => {
    if (val === 'paid') {
      return {
        color: 'success.main',
        bgcolor: 'success.light', // أو success.lighter حسب رغبتك
      };
    }
    if (val === 'partially_paid') {
      return {
        color: 'warning.main',
        bgcolor: 'warning.light',
      };
    }
    return {
      color: 'error.main',
      bgcolor: 'error.light',
    };
  };

  return (
    <>
      {loading && <LoaderOverlay />}
      <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
        {/* Invoice # & Date */}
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
              <Iconify icon="solar:bill-list-bold" width={20} />
            </Avatar>
            <Stack>
              <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600 }}>
                {invoiceNumber}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                {formattedDate}
              </Typography>
            </Stack>
          </Stack>
        </TableCell>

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

        {/* Service */}
        <TableCell>
          <Typography variant="body2" fontWeight={500} noWrap>
            {serviceName}
          </Typography>
        </TableCell>

        {/* Branch */}
        <TableCell>
          <Typography variant="body2" noWrap>
            {branchName}
          </Typography>
        </TableCell>

        {/* Total */}
        <TableCell>
          <Typography variant="subtitle2" fontWeight={700} noWrap color="primary.main">
            {formattedTotal}
          </Typography>
        </TableCell>

        {/* Paid */}
        <TableCell>
          <Typography variant="body2" noWrap color="success.main" fontWeight={600}>
            {formattedPaid}
          </Typography>
        </TableCell>

        {/* Remaining */}
        <TableCell>
          <Typography
            variant="body2"
            noWrap
            fontWeight={600}
            color={remainingAmount > 0 ? 'error.main' : 'text.secondary'}
          >
            {formattedRemaining}
          </Typography>
        </TableCell>

        {/* Status */}
        <TableCell>
          <Chip
            size="small"
            label={t(`invoices.status.${status}`) || status}
            sx={{
              fontWeight: 600,
              fontSize: 11,
              textTransform: 'capitalize',
              ...getStatusStyles(status),
            }}
          />
        </TableCell>

        {/* Actions */}
        <TableCell align="right">
          <InvoiceDropdownActions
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

InvoiceTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};