import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';

import { invoiceCardStyle } from '../../styles';
import useInvoiceCard from '../../hooks/use-invoice-card';
import InvoiceDropdownActions from '../../invoice-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

const InvoiceCard = ({ row, onEdit, onViewDetails, onDelete }) => {
  const { haveAccess } = usePermission('invoices');
  const canViewDetails = haveAccess('viewDetails');

  const {
    t,
    invoiceNumber,
    formattedDate,
    patientName,
    patientPhone,
    patientPhoto,
    doctorName,
    doctorSpecialty,
    branchName,
    serviceName,
    formattedTotal,
    formattedPaid,
    formattedRemaining,
    remainingAmount,
    status,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useInvoiceCard({ row });

  const getStatusStyles = (val) => {
    if (val === 'paid') {
      return {
        color: 'success.main',
        bgcolor: 'success.light',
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
    <Box
      onContextMenu={handleContextMenu}
      sx={(theme) => ({
        ...invoiceCardStyle(theme),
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
                {patientPhone} {branchName !== '-' && `• ${branchName}`}
              </Typography>
            </Box>
          </Stack>

          <Box sx={{ flexShrink: 0 }}>
            <InvoiceDropdownActions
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
          {/* Invoice # & Date */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="solar:bill-list-bold"
              width={16}
              color="primary.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" fontWeight={600} noWrap>
              {invoiceNumber} • {formattedDate}
            </Typography>
          </Stack>

          {/* Service */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="solar:medical-kit-bold"
              width={16}
              color="info.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" color="text.secondary" noWrap>
              {serviceName}
            </Typography>
          </Stack>

          {/* Doctor (if specified) */}
          {doctorName && doctorName !== '-' && (
            <Stack direction="row" alignItems="center" spacing={0.75}>
              <Iconify
                icon="solar:stethoscope-bold"
                width={16}
                color="secondary.main"
                sx={{ flexShrink: 0 }}
              />
              <Typography variant="body2" color="text.secondary" noWrap>
                {doctorName} {doctorSpecialty && `(${doctorSpecialty})`}
              </Typography>
            </Stack>
          )}
        </Stack>
      </Box>

      {/* Financial Info & Footer */}
      <Box mt={2}>
        <Divider sx={{ mb: 1.5, borderStyle: 'dashed' }} />

        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
          <Stack>
            <Typography variant="caption" color="text.secondary">
              {t('invoices.table.total') || 'Total'}
            </Typography>
            <Typography variant="subtitle2" fontWeight={700} color="primary.main">
              {formattedTotal}
            </Typography>
          </Stack>

          <Stack sx={{ textAlign: 'center' }}>
            <Typography variant="caption" color="text.secondary">
              {t('invoices.table.paid') || 'Paid'}
            </Typography>
            <Typography variant="subtitle2" fontWeight={600} color="success.main">
              {formattedPaid}
            </Typography>
          </Stack>

          <Stack sx={{ textAlign: 'right' }}>
            <Typography variant="caption" color="text.secondary">
              {t('invoices.table.remaining') || 'Remaining'}
            </Typography>
            <Typography
              variant="subtitle2"
              fontWeight={600}
              color={remainingAmount > 0 ? 'error.main' : 'text.secondary'}
            >
              {formattedRemaining}
            </Typography>
          </Stack>
        </Stack>

        <Stack direction="row" justifyContent="space-between" alignItems="center">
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
        </Stack>
      </Box>
    </Box>
  );
};

InvoiceCard.propTypes = {
  row: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default InvoiceCard;