import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';

import { paymentCardStyle } from '../../styles';
import usePaymentCard from '../../hooks/use-payment-card';
import PaymentDropdownActions from '../../payment-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

const PaymentCard = ({ row, onEdit, onViewDetails, onDelete }) => {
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
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = usePaymentCard({ row });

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
    <Box
      onContextMenu={handleContextMenu}
      sx={(theme) => ({
        ...paymentCardStyle(theme),
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      })}
    >
      <Box>
        {/* Header Section */}
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
          <Stack
            onClick={canViewDetails ? () => onViewDetails(row) : undefined}
            direction="row"
            spacing={1.5}
            sx={{ flex: 1, cursor: canViewDetails ? 'pointer' : 'default', minWidth: 0, alignItems: 'center' }}
          >
            <Avatar
              src={typeof patientPhoto === 'string' ? patientPhoto : undefined}
              alt={patientName}
              sx={{
                width: 44,
                height: 44,
                borderRadius: 1,
                bgcolor: 'primary.lighter',
                color: 'primary.main',
                flexShrink: 0,
              }}
            >
              <Iconify icon="solar:user-bold" width={24} />
            </Avatar>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }} noWrap>
                {patientName}
              </Typography>
              <Typography variant="body2" fontSize={13} color="textSecondary" noWrap>
                {patientPhone || paymentRef}
              </Typography>
            </Box>
          </Stack>

          <Box sx={{ flexShrink: 0 }}>
            <PaymentDropdownActions
              data-action="dropdown"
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
          </Box>
        </Stack>

        {/* Body Details Section */}
        <Stack spacing={1} mt={2}>
          {/* Invoice # */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="solar:bill-list-bold"
              width={16}
              color="primary.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" fontWeight={600} noWrap>
              {t('payments.table.invoice') || 'Invoice'}: {invoiceNumber}
            </Typography>
            {invoiceStatus && (
              <Typography variant="caption" color="text.secondary" textTransform="capitalize">
                ({t(`invoices.status.${invoiceStatus}`) || invoiceStatus})
              </Typography>
            )}
          </Stack>

          {/* Date */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="solar:calendar-bold"
              width={16}
              color="info.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" color="text.secondary" noWrap>
              {formattedDate}
            </Typography>
          </Stack>
        </Stack>
      </Box>

      {/* Financial Info & Footer */}
      <Box mt={2}>
        <Divider sx={{ mb: 1.5, borderStyle: 'dashed' }} />

        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack>
            <Typography variant="caption" color="text.secondary">
              {t('payments.table.amount') || 'Amount Paid'}
            </Typography>
            <Typography variant="subtitle1" fontWeight={700} color="success.main">
              {formattedAmount}
            </Typography>
          </Stack>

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
        </Stack>
      </Box>
    </Box>
  );
};

PaymentCard.propTypes = {
  row: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default PaymentCard;
