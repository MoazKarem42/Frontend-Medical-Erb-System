import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import Iconify from 'src/components/iconify';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';

import useExpenseTableRow from '../../hooks/use-table-row';
import ExpenseDropdownActions from '../../expense-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

// ----------------------------------------------------------------------

export default function ExpenseTableRow({ row, selected, onEdit, onViewDetails, onDelete }) {
  const theme = useTheme();
  const { haveAccess } = usePermission('expenses');
  const canViewDetails = haveAccess('viewDetails');

  const {
    t,
    expenseRef,
    title,
    branchName,
    formattedAmount,
    category,
    paymentMethod,
    formattedDate,
    receiptUrl,
    loading,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useExpenseTableRow({ row });

  const getMethodStyles = (method) => {
    switch (method) {
      case 'card':
        return {
          color: 'info.main',
          bgcolor: alpha(theme.palette.info.main, 0.1),
          icon: 'solar:card-bold',
        };
      case 'bank_transfer':
        return {
          color: 'warning.main',
          bgcolor: alpha(theme.palette.warning.main, 0.1),
          icon: 'solar:banknote-bold',
        };
      case 'check':
        return {
          color: 'secondary.main',
          bgcolor: alpha(theme.palette.secondary.main, 0.1),
          icon: 'solar:bill-list-bold',
        };
      case 'online':
        return {
          color: 'primary.main',
          bgcolor: alpha(theme.palette.primary.main, 0.1),
          icon: 'solar:global-bold',
        };
      case 'cash':
      default:
        return {
          color: 'success.main',
          bgcolor: alpha(theme.palette.success.main, 0.1),
          icon: 'solar:wallet-money-bold',
        };
    }
  };

  const methodStyle = getMethodStyles(paymentMethod);

  const getMethodLabel = (method) => {
    if (!method) return '-';
    const key = `expenses.methods.${method.toLowerCase()}`;
    const translated = t(key);
    return translated !== key ? translated : method;
  };

  const getCategoryLabel = (cat) => {
    if (!cat) return '-';
    const key = `expenses.categories.${cat.toLowerCase()}`;
    const translated = t(key);
    return translated !== key ? translated : cat;
  };

  return (
    <>
      {loading && <LoaderOverlay />}
      <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
        {/* Title & Ref */}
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
                bgcolor: alpha(theme.palette.error.main, 0.1),
                color: 'error.main',
              }}
            >
              <Iconify icon="solar:wallet-money-bold" width={20} />
            </Avatar>
            <Stack sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600 }}>
                {title || '-'}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                {expenseRef}
              </Typography>
            </Stack>
          </Stack>
        </TableCell>

        {/* Branch */}
        <TableCell
          sx={{ cursor: canViewDetails ? 'pointer' : 'default' }}
          onClick={canViewDetails ? () => onViewDetails(row) : undefined}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <Iconify icon="fluent:branch-16-regular" width={16} sx={{ color: 'text.secondary' }} />
            <Typography variant="body2" noWrap>
              {branchName}
            </Typography>
          </Stack>
        </TableCell>

        {/* Amount */}
        <TableCell sx={{ cursor: 'pointer' }} onClick={() => onViewDetails(row)}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'error.main' }}>
            {formattedAmount}
          </Typography>
        </TableCell>

        {/* Category */}
        <TableCell sx={{ cursor: 'pointer' }} onClick={() => onViewDetails(row)}>
          {category ? (
            <Chip
              label={getCategoryLabel(category)}
              size="small"
              variant="soft"
              sx={{
                fontWeight: 600,

                color: 'warning.main',
                backgroundColor: 'warning.light',
              }}
            />
          ) : (
            <Typography variant="caption" sx={{ color: 'text.disabled' }}>
              -
            </Typography>
          )}
        </TableCell>

        {/* Date */}
        <TableCell sx={{ cursor: 'pointer' }} onClick={() => onViewDetails(row)}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {formattedDate}
          </Typography>
        </TableCell>

        {/* Payment Method */}
        <TableCell sx={{ cursor: 'pointer' }} onClick={() => onViewDetails(row)}>
          {paymentMethod ? (
            <Chip
              icon={
                <Iconify icon={methodStyle.icon} width={14} sx={{ color: methodStyle.color }} />
              }
              label={getMethodLabel(paymentMethod)}
              size="small"
              sx={{
                bgcolor: methodStyle.bgcolor,
                color: methodStyle.color,
                fontWeight: 600,
              }}
            />
          ) : (
            <Typography variant="caption" sx={{ color: 'text.disabled' }}>
              -
            </Typography>
          )}
        </TableCell>

        {/* Receipt Attachment */}
        <TableCell sx={{ cursor: 'pointer' }} onClick={() => onViewDetails(row)}>
          {receiptUrl ? (
            <Box
              component="img"
              src={receiptUrl}
              alt="Receipt"
              sx={{
                width: 36,
                height: 36,
                borderRadius: 1,
                objectFit: 'cover',
                border: (th) => `1px solid ${th.palette.divider}`,
              }}
            />
          ) : (
            <Typography variant="caption" sx={{ color: 'text.disabled' }}>
              -
            </Typography>
          )}
        </TableCell>

        {/* Actions Dropdown */}
        <TableCell align="right">
          <ExpenseDropdownActions
            row={row}
            anchorEl={anchorEl}
            mousePos={mousePos}
            handleClose={handleClose}
            handleIconClick={handleIconClick}
            onViewDetails={onViewDetails}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </TableCell>
      </TableRow>
    </>
  );
}

ExpenseTableRow.propTypes = {
  onDelete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
};
