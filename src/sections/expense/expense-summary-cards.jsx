import i18next from 'i18next';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid2';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { useTranslate } from 'src/locales';
import { useGetExpenseSummary } from 'src/services/expense/queries';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function ExpenseSummaryCards({ filters }) {
  const { t } = useTranslate();
  const theme = useTheme();

  const { data: summaryResponse, isLoading } = useGetExpenseSummary(
    i18next.language,
    true,
    filters
  );

  const summaryData = summaryResponse?.data || {};
  const totalAmount = summaryData.totalAmount || 0;
  const totalCount = summaryData.totalCount || 0;
  const byCategory = Array.isArray(summaryData.byCategory) ? summaryData.byCategory : [];
  const byPaymentMethod = Array.isArray(summaryData.byPaymentMethod)
    ? summaryData.byPaymentMethod
    : [];

  const topCategory = byCategory.length > 0 ? byCategory[0] : null;
  const topMethod = byPaymentMethod.length > 0 ? byPaymentMethod[0] : null;

  const currency = t('common.currency') || 'EGP';

  const getCategoryLabel = (cat) => {
    if (!cat) return t('expenses.summary.no_data') || 'None';
    const key = `expenses.categories.${cat.toLowerCase()}`;
    const translated = t(key);
    return translated !== key ? translated : cat;
  };

  const getMethodLabel = (method) => {
    if (!method) return t('expenses.summary.no_data') || 'None';
    const key = `expenses.methods.${method.toLowerCase()}`;
    const translated = t(key);
    return translated !== key ? translated : method;
  };

  const cards = [
    {
      title: t('expenses.summary.total_expenses') || 'Total Expenses',
      value: `${Number(totalAmount).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })} ${currency}`,
      subtitle: `${totalCount} ${t('expenses.summary.total_count') || 'Transactions'}`,
      icon: 'solar:wallet-money-bold-duotone',
      color: theme.palette.error.main,
      bgcolor: alpha(theme.palette.error.main, 0.08),
    },
    {
      title: t('expenses.summary.total_count') || 'Total Transactions',
      value: `${Number(totalCount).toLocaleString()}`,
      subtitle: `${t('expenses.title') || 'Expenses Recorded'}`,
      icon: 'solar:bill-list-bold-duotone',
      color: theme.palette.info.main,
      bgcolor: alpha(theme.palette.info.main, 0.08),
    },
    {
      title: t('expenses.summary.top_category') || 'Top Category',
      value: topCategory ? getCategoryLabel(topCategory.category) : t('expenses.summary.no_data'),
      subtitle: topCategory
        ? `${Number(topCategory.totalAmount || 0).toLocaleString()} ${currency} (${topCategory.count || 0})`
        : '-',
      icon: 'solar:pie-chart-2-bold-duotone',
      color: theme.palette.warning.main,
      bgcolor: alpha(theme.palette.warning.main, 0.08),
    },
    {
      title: t('expenses.summary.top_payment_method') || 'Top Payment Method',
      value: topMethod ? getMethodLabel(topMethod.paymentMethod) : t('expenses.summary.no_data'),
      subtitle: topMethod
        ? `${Number(topMethod.totalAmount || 0).toLocaleString()} ${currency} (${topMethod.count || 0})`
        : '-',
      icon: 'solar:card-bold-duotone',
      color: theme.palette.success.main,
      bgcolor: alpha(theme.palette.success.main, 0.08),
    },
  ];

  return (
    <Grid container spacing={2} mb={3}>
      {cards.map((card, index) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
          <Card
            sx={{
              p: 2.5,
              borderRadius: 2,
              boxShadow: theme.customShadows.card,
              border: `1px solid ${theme.palette.divider}`,
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Stack spacing={0.5} sx={{ minWidth: 0 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                {card.title}
              </Typography>

              {isLoading ? (
                <Skeleton variant="text" width={120} height={32} />
              ) : (
                <Typography
                  variant="h6"
                  noWrap
                  sx={{
                    fontWeight: 700,
                    color: 'text.primary',
                  }}
                >
                  {card.value}
                </Typography>
              )}

              {isLoading ? (
                <Skeleton variant="text" width={80} height={20} />
              ) : (
                <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 500 }} noWrap>
                  {card.subtitle}
                </Typography>
              )}
            </Stack>

            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 1.5,
                bgcolor: card.bgcolor,
                color: card.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                ml: 2,
              }}
            >
              <Iconify icon={card.icon} width={26} />
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

ExpenseSummaryCards.propTypes = {
  filters: PropTypes.object,
};
