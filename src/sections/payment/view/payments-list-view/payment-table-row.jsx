import PropTypes from 'prop-types';

import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';

import usePaymentTableRow from '../../hooks/use-table-row';
import PaymentDropdownActions from '../../payment-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

export default function PaymentTableRow({
  row,
  selected,
  onEdit,
  onViewDetails,
  onDelete,
}) {
  const { haveAccess } = usePermission('payments');
  const canViewDetails = haveAccess('viewDetails');

  const {
    t,
    paymentRef,
    patientName,
    patientPhone,
    patientPhoto,
    invoiceNumber,
    invoiceStatus,
    formattedAmount,
    paymentMethod,
    formattedDate,
    loading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = usePaymentTableRow({ row });

  const getMethodStyles = (method) => {
    switch (method) {
      case 'card':
        return { color: 'info.main', bgcolor: 'info.light' };
      case 'bank_transfer':
        return { color: 'warning.main', bgcolor: 'warning.light' };
      case 'online':
        return { color: 'primary.main', bgcolor: 'primary.light' };
      case 'cash':
      default:
        return { color: 'success.main', bgcolor: 'success.light' };
    }
  };

  return (
    <>
      {loading && <LoaderOverlay />}
      <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
        {/* Payment Ref & Date */}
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
              <Iconify icon="solar:card-2-bold" width={20} />
            </Avatar>
            <Stack>
              <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600 }}>
                {paymentRef}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                {formattedDate}
              </Typography>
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

        {/* Invoice */}
        <TableCell>
          <Stack spacing={0.5}>
            <Typography variant="body2" fontWeight={600} noWrap>
              {invoiceNumber}
            </Typography>
            {invoiceStatus && (
              <Typography variant="caption" color="text.secondary" textTransform="capitalize">
                {t(`invoices.status.${invoiceStatus}`) || invoiceStatus}
              </Typography>
            )}
          </Stack>
        </TableCell>

        {/* Amount */}
        <TableCell>
          <Typography variant="subtitle2" fontWeight={700} noWrap color="success.main">
            {formattedAmount}
          </Typography>
        </TableCell>

        {/* Payment Method */}
        <TableCell>
          <Chip
            size="small"
            variant="soft"
            label={t(`payments.methods.${paymentMethod}`) || paymentMethod}
            sx={{
              fontWeight: 600,
              fontSize: 11,
              textTransform: 'capitalize',
              ...getMethodStyles(paymentMethod),
            }}
          />
        </TableCell>

        {/* Payment Date */}
        <TableCell>
          <Typography variant="body2" noWrap color="text.secondary">
            {formattedDate}
          </Typography>
        </TableCell>

        {/* Actions */}
        <TableCell align="right">
          <PaymentDropdownActions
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

PaymentTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
