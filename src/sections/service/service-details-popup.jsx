import dayjs from 'dayjs';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

export default function ServiceDetailsInfoPopup({ handleClose, open, data = {} }) {
  const { t } = useTranslate();

  const {
    _id,
    id,
    name,
    description,
    category,
    price,
    duration,
    branch,
    createdAt,
    updatedAt,
  } = data || {};

  const serviceId = _id || id;
  const branchName =
    typeof branch === 'object' && branch !== null ? branch.name : branch || '-';
  const branchPhone =
    typeof branch === 'object' && branch !== null ? branch.phone : '';
  const branchAddress =
    typeof branch === 'object' && branch !== null ? branch.address : '';

  const categoryLabel = category
    ? t(`services.categories.${category}`) || category
    : 'General';

  const formattedPrice =
    typeof price === 'number'
      ? `${price.toLocaleString()} ${t('common.currency') || 'EGP'}`
      : `${price || 0} ${t('common.currency') || 'EGP'}`;

  const formattedDuration = `${duration || 30} ${t('services.table.minutes', { count: duration || 30 }) || 'mins'}`;

  const formattedCreatedAt =
    createdAt && dayjs(createdAt).isValid()
      ? dayjs(createdAt).format('DD MMM YYYY, hh:mm A')
      : '-';

  const formattedUpdatedAt =
    updatedAt && dayjs(updatedAt).isValid()
      ? dayjs(updatedAt).format('DD MMM YYYY, hh:mm A')
      : null;

  return (
    <PopupModal
      width="medium"
      title={t('services.details.title') || 'Service Details'}
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={3} sx={{ pt: 1 }}>
        {/* Service Header Overview */}
        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar
            sx={{
              width: 54,
              height: 54,
              borderRadius: 2,
              bgcolor: 'primary.lighter',
              color: 'primary.main',
            }}
          >
            <Iconify icon="solar:medical-kit-bold" width={32} />
          </Avatar>

          <Stack spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h6" noWrap>
              {name || '-'}
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
              <Chip
                size="small"
                label={categoryLabel}
                color="primary"
                variant="soft"
                sx={{ fontWeight: 600, fontSize: 11 }}
              />
              {serviceId && (
                <Typography variant="caption" color="text.secondary">
                  #{serviceId.substring(serviceId.length - 8)}
                </Typography>
              )}
            </Stack>
          </Stack>
        </Stack>

        <Divider />

        {/* Pricing & Duration Info Cards */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Card
            variant="outlined"
            sx={{
              p: 2,
              flex: 1,
              bgcolor: 'background.neutral',
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
            }}
          >
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: 'success.lighter',
                color: 'success.main',
              }}
            >
              <Iconify icon="solar:tag-price-bold" width={22} />
            </Avatar>
            <Box>
              <Typography variant="caption" color="text.secondary">
                {t('services.details.price') || 'Price'}
              </Typography>
              <Typography variant="subtitle1" fontWeight={700} color="success.dark">
                {formattedPrice}
              </Typography>
            </Box>
          </Card>

          <Card
            variant="outlined"
            sx={{
              p: 2,
              flex: 1,
              bgcolor: 'background.neutral',
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
            }}
          >
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: 'info.lighter',
                color: 'info.main',
              }}
            >
              <Iconify icon="solar:clock-circle-bold" width={22} />
            </Avatar>
            <Box>
              <Typography variant="caption" color="text.secondary">
                {t('services.details.duration') || 'Duration'}
              </Typography>
              <Typography variant="subtitle1" fontWeight={600}>
                {formattedDuration}
              </Typography>
            </Box>
          </Card>
        </Stack>

        {/* Branch Info Card */}
        <Card variant="outlined" sx={{ p: 2 }}>
          <Stack spacing={1}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Iconify icon="fluent:branch-16-filled" width={18} color="primary.main" />
              <Typography variant="subtitle2">
                {t('services.details.branch_info') || 'Branch Information'}
              </Typography>
            </Stack>

            <Typography variant="body2" fontWeight={600}>
              {branchName}
            </Typography>

            {branchPhone && (
              <Stack direction="row" alignItems="center" spacing={1}>
                <Iconify icon="solar:phone-bold" width={14} color="text.secondary" />
                <Typography variant="caption" color="text.secondary">
                  {branchPhone}
                </Typography>
              </Stack>
            )}

            {branchAddress && (
              <Stack direction="row" alignItems="center" spacing={1}>
                <Iconify icon="solar:map-point-bold" width={14} color="text.secondary" />
                <Typography variant="caption" color="text.secondary">
                  {branchAddress}
                </Typography>
              </Stack>
            )}
          </Stack>
        </Card>

        {/* Description Section */}
        <Card variant="outlined" sx={{ p: 2 }}>
          <Stack spacing={1}>
            <Typography variant="subtitle2">
              {t('services.details.description') || 'Description'}
            </Typography>
            <Typography
              variant="body2"
              color={description ? 'text.primary' : 'text.secondary'}
              sx={{ whiteSpace: 'pre-wrap' }}
            >
              {description || t('services.details.no_description') || 'No description provided'}
            </Typography>
          </Stack>
        </Card>

        {/* Metadata Timestamps */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          justifyContent="space-between"
          sx={{ pt: 1 }}
        >
          <Typography variant="caption" color="text.secondary">
            {t('services.details.created_at') || 'Created At'}: {formattedCreatedAt}
          </Typography>
          {formattedUpdatedAt && (
            <Typography variant="caption" color="text.secondary">
              {t('services.details.updated_at') || 'Updated At'}: {formattedUpdatedAt}
            </Typography>
          )}
        </Stack>

        {/* Footer */}
        <Stack direction="row" justifyContent="flex-end" sx={{ pt: 1 }}>
          <Button variant="outlined" color="inherit" onClick={handleClose}>
            {t('services.details.close') || 'Close'}
          </Button>
        </Stack>
      </Stack>
    </PopupModal>
  );
}

ServiceDetailsInfoPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
