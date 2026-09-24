import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import Iconify from 'src/components/iconify';

import { expenseCardStyle } from '../../styles';
import useExpenseCard from '../../hooks/use-expense-card';
import ExpenseDropdownActions from '../../expense-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

// ----------------------------------------------------------------------

const ExpenseCard = ({ row, onEdit, onViewDetails, onDelete }) => {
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
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useExpenseCard({ row });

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
    <Box
      onContextMenu={handleContextMenu}
      sx={{
        ...expenseCardStyle(theme),
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: canViewDetails ? 'pointer' : 'default',
      }}
      onClick={(e) => {
        if (!canViewDetails || e.target.closest('[data-action="dropdown"]') || e.target.closest('.MuiIconButton-root')) {
          return;
        }
        onViewDetails(row);
      }}
    >
      <Box>
        {/* Header Section */}
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
          <Stack direction="row" spacing={1.5} sx={{ flex: 1, minWidth: 0, alignItems: 'center' }}>
            <Avatar
              sx={{
                width: 44,
                height: 44,
                borderRadius: 1.5,
                bgcolor: alpha(theme.palette.error.main, 0.1),
                color: 'error.main',
                flexShrink: 0,
              }}
            >
              <Iconify icon="solar:wallet-money-bold" width={24} />
            </Avatar>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }} noWrap>
                {title || '-'}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                {expenseRef}
              </Typography>
            </Box>
          </Stack>

          <Box
            sx={{ flexShrink: 0 }}
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <ExpenseDropdownActions
              data-action="dropdown"
              {...{
                row,
                onEdit,
                onViewDetails,
                onDelete,
                handleClose,
                handleIconClick,
                anchorEl,
                mousePos,
              }}
            />
          </Box>
        </Stack>

        {/* Branch & Date Info */}
        <Stack spacing={1} mt={2}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Iconify
              icon="fluent:branch-16-regular"
              width={16}
              sx={{ color: 'text.secondary', flexShrink: 0 }}
            />
            <Typography variant="body2" color="text.secondary" noWrap>
              {branchName}
            </Typography>
          </Stack>

          <Stack direction="row" alignItems="center" spacing={1}>
            <Iconify
              icon="solar:calendar-date-outline"
              width={16}
              sx={{ color: 'text.secondary', flexShrink: 0 }}
            />
            <Typography variant="body2" color="text.secondary" noWrap>
              {formattedDate}
            </Typography>
          </Stack>
        </Stack>

        {/* Amount Box */}
        <Box
          sx={{
            mt: 2,
            p: 1.5,
            borderRadius: 1.5,
            bgcolor: alpha(theme.palette.error.main, 0.04),
            border: `1px solid ${alpha(theme.palette.error.main, 0.12)}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
            {t('expenses.table.amount') || 'Amount'}
          </Typography>
          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'error.main' }}>
            {formattedAmount}
          </Typography>
        </Box>
      </Box>

      {/* Footer Meta: Category, Method, Receipt */}
      <Box sx={{ mt: 2 }}>
        <Divider sx={{ mb: 1.5, borderStyle: 'dashed' }} />
        <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1}>
          <Stack direction="row" spacing={1} alignItems="center">
            {category && (
              <Chip
                label={getCategoryLabel(category)}
                size="small"
                variant="soft"
                sx={{
                  fontWeight: 600,
                  fontSize: 11,

                  color: 'warning.main',
                  backgroundColor: 'warning.light',
                }}
              />
            )}
            {paymentMethod && (
              <Chip
                icon={
                  <Iconify icon={methodStyle.icon} width={13} sx={{ color: methodStyle.color }} />
                }
                label={getMethodLabel(paymentMethod)}
                size="small"
                sx={{
                  bgcolor: methodStyle.bgcolor,
                  color: methodStyle.color,
                  fontWeight: 600,
                  fontSize: 11,
                }}
              />
            )}
          </Stack>

          {receiptUrl && (
            <Chip
              icon={<Iconify icon="solar:gallery-bold" width={13} />}
              label={t('expenses.table.receipt') || 'Receipt'}
              size="small"
              variant="outlined"
              color="info"
              sx={{ fontSize: 11, fontWeight: 600 }}
              onClick={(e) => {
                e.stopPropagation();
                window.open(receiptUrl, '_blank');
              }}
            />
          )}
        </Stack>
      </Box>
    </Box>
  );
};

ExpenseCard.propTypes = {
  onDelete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  row: PropTypes.object.isRequired,
};

export default ExpenseCard;
