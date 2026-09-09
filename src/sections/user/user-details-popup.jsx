// import from mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
// import from components
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import Iconify from 'src/components/iconify';
import Image from 'src/components/image';
import { usePermission } from '@/hooks/use-permission';
import Status from 'src/components/status/Status';
import { useTranslate } from 'src/locales';
// style file
import { userImageStyle } from './styles';

// ----------------------------------------------------------------------

function UserHeader({ avatar, name }) {
  return avatar ? (
    <Image src={avatar} sx={userImageStyle} />
  ) : (
    <Iconify icon="eva:person-fill" sx={userImageStyle} />
  );
}

export default function UserDetailsInfoPopup({ handleClose, open, data = {} }) {
  const { t } = useTranslate();
  const {
    avatar,
    name,
    email,
    phone,
    role,
    isActive,
    branch,
    lastLogin,
    passwordChangedAt,
    createdAt,
    updatedAt,
  } = data;



  const statusLabel = isActive ? t('users.status.activated') : t('users.status.deactivated');

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  };

  return (
    <PopupModal
      width="large"
      title={t('users.details.title') || 'User Details'}
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={2.5}>
        {/* Header Section */}
        <Stack spacing={2} direction="row" alignItems="center">
          <UserHeader avatar={avatar} name={name} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6">{name || 'N/A'}</Typography>
            <Typography
              variant="body2"
              color="textSecondary"
              sx={{ textTransform: 'capitalize', fontWeight: 600 }}
            >
              {role || 'N/A'}
            </Typography>
            <Status
              status={isActive ? 'Activated' : 'Deactivated'}
              labelStatus={statusLabel}
              sx={{ height: 24, px: 1, mt: 1 }}
            />
          </Box>
        </Stack>

        <Divider />

        {/* Detailed Information List */}
        <Stack spacing={1.5}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('users.form.email') || 'Email'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {email || '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('users.form.phone') || 'Phone'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {phone || '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('users.details.branch') || 'Branch'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {branch || 'N/A'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('users.details.last_login') || 'Last Login'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(lastLogin)}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('users.details.password_changed_at') || 'Password Changed At'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(passwordChangedAt)}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('users.details.created_at') || 'Created At'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(createdAt)}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between" mb={3}>
            <Typography variant="body2" color="text.secondary">
              {t('users.details.updated_at') || 'Updated At'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(updatedAt)}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </PopupModal>
  );
}
