import dayjs from 'dayjs';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid2';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

// ----------------------------------------------------------------------

export default function ExpenseDetailsInfoPopup({ handleClose, open, data = {} }) {
  const { t } = useTranslate();
  const theme = useTheme();

  const {
    _id,
    id,
    branch,
    title,
    amount = 0,
    category,
    date,
    paymentMethod,
    description,
    receiptNumber,
    receiptImage,
    createdBy,
    createdAt,
    updatedAt,
  } = data;

  const expenseRef = id || _id ? `#${(id || _id).substring((id || _id).length - 8)}` : 'EXP';

  const branchName =
    typeof branch === 'object' && branch !== null ? branch.name : branch || '-';

  const creatorName =
    typeof createdBy === 'object' && createdBy !== null ? createdBy.name : createdBy || null;

  const dateValue = date || createdAt;
  const formattedDate =
    dateValue && dayjs(dateValue).isValid() ? dayjs(dateValue).format('DD MMMM YYYY') : '-';

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  };

  const currency = t('common.currency') || 'EGP';
  const formatMoney = (val) =>
    `${Number(val || 0).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} ${currency}`;

  const getMethodStyles = (method) => {
    switch (method) {
      case 'card':
        return { color: 'info.main', bgcolor: alpha(theme.palette.info.main, 0.1), icon: 'solar:card-bold' };
      case 'bank_transfer':
        return { color: 'warning.main', bgcolor: alpha(theme.palette.warning.main, 0.1), icon: 'solar:banknote-bold' };
      case 'check':
        return { color: 'secondary.main', bgcolor: alpha(theme.palette.secondary.main, 0.1), icon: 'solar:bill-list-bold' };
      case 'online':
        return { color: 'primary.main', bgcolor: alpha(theme.palette.primary.main, 0.1), icon: 'solar:global-bold' };
      case 'cash':
      default:
        return { color: 'success.main', bgcolor: alpha(theme.palette.success.main, 0.1), icon: 'solar:wallet-money-bold' };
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

  const receiptUrl = receiptImage?.url || (typeof receiptImage === 'string' ? receiptImage : null);

  return (
    <PopupModal
      open={open}
      handleClose={handleClose}
      title={t('expenses.details.title') || 'Expense Details'}
      width='large'
    >
      <Box sx={{ p: 1 }}>
        {/* Header Block with Reference & Amount */}
        <Box
          sx={{
            p: 2.5,
            mb: 3,
            borderRadius: 2,
            bgcolor: (th) => alpha(th.palette.error.main, 0.04),
            border: (th) => `1px solid ${alpha(th.palette.error.main, 0.15)}`,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: 2,
          }}
        >
          <Stack spacing={0.5}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Chip
                label={expenseRef}
                size="small"
                variant="outlined"
                sx={{ fontWeight: 700, borderColor: 'text.secondary' }}
              />
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {title || '-'}
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1} alignItems="center">
              <Iconify icon="fluent:branch-16-regular" width={16} sx={{ color: 'text.secondary' }} />
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {branchName}
              </Typography>
            </Stack>
          </Stack>

          <Stack alignItems={{ xs: 'flex-start', sm: 'flex-end' }} spacing={0.5}>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              {t('expenses.details.amount') || 'Total Amount'}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 800, color: 'error.main' }}>
              {formatMoney(amount)}
            </Typography>
          </Stack>
        </Box>

        {/* Expense Info Grid */}
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
          {t('expenses.details.expense_info') || 'Expense Information'}
        </Typography>

        <Grid container spacing={2} mb={3}>
          {/* Category */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
            <Box sx={{ p: 1.5, borderRadius: 1.5, bgcolor: 'background.neutral', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                {t('expenses.details.category') || 'Category'}
              </Typography>
              <Box>
                <Chip
                  label={getCategoryLabel(category)}
                  size="small"
                  
                  variant="soft"
                  sx={{ fontWeight: 600  , 
                    color:"warning.main" ,
                    bgcolor:"warning.light"
                  }}
                />
              </Box>
            </Box>
          </Grid>

          {/* Payment Method */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
            <Box sx={{ p: 1.5, borderRadius: 1.5, bgcolor: 'background.neutral', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                {t('expenses.details.payment_method') || 'Payment Method'}
              </Typography>
              <Box>
                <Chip
                  icon={<Iconify icon={methodStyle.icon} width={16} sx={{ color: methodStyle.color }} />}
                  label={getMethodLabel(paymentMethod)}
                  size="small"
                  sx={{
                    bgcolor: methodStyle.bgcolor,
                    color: methodStyle.color,
                    fontWeight: 600,
                  }}
                />
              </Box>
            </Box>
          </Grid>

          {/* Date */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
            <Box sx={{ p: 1.5, borderRadius: 1.5, bgcolor: 'background.neutral', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                {t('expenses.details.date') || 'Expense Date'}
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {formattedDate}
              </Typography>
            </Box>
          </Grid>

          {/* Receipt Number */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex' }}>
            <Box sx={{ p: 1.5, borderRadius: 1.5, bgcolor: 'background.neutral', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                {t('expenses.details.receipt_number') || 'Receipt Number'}
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {receiptNumber || '-'}
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Description / Notes */}
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
          {t('expenses.details.description') || 'Description / Notes'}
        </Typography>

        <Box
          sx={{
            p: 2,
            mb: 3,
            borderRadius: 1.5,
            bgcolor: 'background.neutral',
            border: (th) => `1px solid ${th.palette.divider}`,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: description ? 'text.primary' : 'text.disabled',
              fontStyle: description ? 'normal' : 'italic',
              whiteSpace: 'pre-wrap',
            }}
          >
            {description || t('expenses.details.no_description') || 'No description provided'}
          </Typography>
        </Box>

        {/* Receipt Image Section */}
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
          {t('expenses.details.receipt_image') || 'Receipt Attachment'}
        </Typography>

        <Box
          sx={{
            p: 2,
            mb: 3,
            borderRadius: 1.5,
            bgcolor: 'background.neutral',
            border: (th) => `1px solid ${th.palette.divider}`,
          }}
        >
          {receiptUrl ? (
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
              <Box
                component="img"
                src={receiptUrl}
                alt="Expense Receipt"
                sx={{
                  width: { xs: '100%', sm: 160 },
                  height: 120,
                  objectFit: 'cover',
                  borderRadius: 1.5,
                  border: (th) => `1px solid ${th.palette.divider}`,
                  cursor: 'pointer',
                  '&:hover': { opacity: 0.9 },
                }}
                onClick={() => window.open(receiptUrl, '_blank')}
              />

              <Stack spacing={1} sx={{ width: '100%' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  {receiptNumber ? `Receipt #${receiptNumber}` : 'Attached Receipt Image'}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  Click to open full size image in a new tab
                </Typography>
                <Box>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<Iconify icon="solar:arrow-right-up-bold" />}
                    onClick={() => window.open(receiptUrl, '_blank')}
                  >
                    {t('expenses.details.view_original_image') || 'Open Full Receipt'}
                  </Button>
                </Box>
              </Stack>
            </Stack>
          ) : (
            <Typography variant="body2" sx={{ color: 'text.disabled', fontStyle: 'italic' }}>
              {t('expenses.details.no_receipt') || 'No receipt image attached'}
            </Typography>
          )}
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Audit Timestamps */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={1}
          sx={{ color: 'text.secondary' }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            {creatorName && (
              <Typography variant="caption">
                {t('expenses.details.created_by') || 'Recorded by'}:{' '}
                <strong>{creatorName}</strong>
              </Typography>
            )}
          </Stack>

          <Stack direction="row" spacing={2}>
            {createdAt && (
              <Typography variant="caption">
                {t('expenses.details.created_at') || 'Created'}: {formatDate(createdAt)}
              </Typography>
            )}
            {updatedAt && (
              <Typography variant="caption">
                {t('expenses.details.updated_at') || 'Updated'}: {formatDate(updatedAt)}
              </Typography>
            )}
          </Stack>
        </Stack>

        <Stack direction="row" justifyContent="flex-end" sx={{ mt: 3 }}>
          <Button variant="outlined" onClick={handleClose}>
            {t('expenses.details.close') || 'Close'}
          </Button>
        </Stack>
      </Box>
    </PopupModal>
  );
}

ExpenseDetailsInfoPopup.propTypes = {
  data: PropTypes.object,
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
};