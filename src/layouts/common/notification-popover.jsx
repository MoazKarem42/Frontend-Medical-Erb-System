import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import Badge from '@mui/material/Badge';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import Divider from '@mui/material/Divider';
import { alpha } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ListItemText from '@mui/material/ListItemText';
import ListItemButton from '@mui/material/ListItemButton';
import CircularProgress from '@mui/material/CircularProgress';

import { fToNow } from 'src/utils/format-time';

import { useNotificationContext } from 'src/contexts/notification-context';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import EmptyContent from 'src/components/empty-content';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function NotificationPopover() {
  const { t } = useTranslation();
  const popover = usePopover();

  const {
    notifications,
    unreadCount,
    loading,
    initialLoaded,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    handleNotificationClick,
    getNotificationTypeConfig,
  } = useNotificationContext();

  const handleOpen = (event) => {
    popover.onOpen(event);
    if (!initialLoaded) {
      fetchNotifications();
    }
  };

  const handleClickItem = (notification) => {
    handleNotificationClick(notification);
    popover.onClose();
  };

  const handleSingleMarkRead = (event, notificationId) => {
    event.stopPropagation();
    markAsRead(notificationId);
  };

  const renderContentList = () => {
    if (loading && notifications.length === 0) {
      return (
        <Stack alignItems="center" justifyContent="center" sx={{ height: 260, p: 3 }}>
          <CircularProgress size={32} thickness={4} />
          <Typography variant="caption" sx={{ color: 'text.secondary', mt: 2 }}>
            {t('common.loading', 'Loading notifications...')}
          </Typography>
        </Stack>
      );
    }

    if (notifications.length === 0) {
      return (
        <EmptyContent
          title={t('common.no_notifications', 'No notifications')}
          description={t(
            'common.no_notifications_desc',
            "You have no notifications at this time."
          )}
          sx={{ py: 6, px: 2 }}
        />
      );
    }

    return (
      <List disablePadding>
        {notifications.map((notification) => {
          const notifId = notification.id || notification._id;
          const isRead = Boolean(notification.isRead ?? notification.is_read);
          const config = getNotificationTypeConfig(notification.type);

          return (
            <NotificationItem
              key={notifId}
              notification={notification}
              isRead={isRead}
              config={config}
              onClick={() => handleClickItem(notification)}
              onMarkRead={(e) => handleSingleMarkRead(e, notifId)}
            />
          );
        })}
      </List>
    );
  };

  return (
    <>
      <IconButton
        color={popover.open ? 'primary' : 'default'}
        onClick={handleOpen}
        sx={{
          width: 40,
          height: 40,
          transition: (theme) =>
            theme.transitions.create(['background-color', 'transform'], {
              duration: theme.transitions.duration.shorter,
            }),
          '&:hover': {
            transform: 'scale(1.06)',
          },
          ...(popover.open && {
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
          }),
        }}
        aria-label="Notifications"
      >
        <Badge
          badgeContent={unreadCount}
          color="error"
          max={99}
          invisible={unreadCount === 0}
          sx={{
            '& .MuiBadge-badge': {
              fontWeight: 700,
              fontSize: '0.72rem',
              height: 18,
              minWidth: 18,
              px: 0.5,
              boxShadow: (theme) => `0 0 0 2px ${theme.palette.background.paper}`,
            },
          }}
        >
          <Iconify
            icon={unreadCount > 0 ? 'solar:bell-bing-bold-duotone' : 'solar:bell-bold-duotone'}
            width={24}
            sx={{
              color: unreadCount > 0 ? 'primary.main' : 'text.secondary',
            }}
          />
        </Badge>
      </IconButton>

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        sx={{
          width: { xs: 340, sm: 400 },
          p: 0,
        }}
      >
        {/* Header */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ py: 2, px: 2.5 }}
        >
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              {t('common.notifications', 'Notifications')}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {unreadCount > 0
                ? `${unreadCount} ${t('common.unread', 'unread')}`
                : t('common.all_read', 'All caught up')}
            </Typography>
          </Box>

          {unreadCount > 0 && (
            <Tooltip title={t('common.mark_all_read', 'Mark all as read')} arrow>
              <IconButton
                color="primary"
                size="small"
                onClick={markAllAsRead}
                sx={{
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                  '&:hover': {
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.16),
                  },
                }}
              >
                <Iconify icon="solar:check-read-bold-duotone" width={20} />
              </IconButton>
            </Tooltip>
          )}
        </Stack>

        <Divider sx={{ borderStyle: 'dashed' }} />

        {/* Scrollable Container without Pagination */}
        <Scrollbar
          sx={{
            height: { xs: 340, sm: 420 },
            maxHeight: 420,
          }}
        >
          {renderContentList()}
        </Scrollbar>
      </CustomPopover>
    </>
  );
}

// ----------------------------------------------------------------------

function NotificationItem({ notification, isRead, config, onClick, onMarkRead }) {
  const { t } = useTranslation();

  return (
    <ListItemButton
      disableRipple
      onClick={onClick}
      sx={{
        py: 1.5,
        px: 2.5,
        alignItems: 'flex-start',
        borderBottom: (theme) => `dashed 1px ${theme.palette.divider}`,
        transition: (theme) =>
          theme.transitions.create(['background-color'], {
            duration: theme.transitions.duration.shorter,
          }),
        ...(!isRead && {
          bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05),
        }),
        '&:hover': {
          bgcolor: (theme) =>
            !isRead
              ? alpha(theme.palette.primary.main, 0.1)
              : alpha(theme.palette.action.hover, 0.8),
        },
      }}
    >
      {/* Type Icon Avatar */}
      <Avatar
        sx={{
          width: 40,
          height: 40,
          mr: 1.75,
          flexShrink: 0,
          color: config.color,
          bgcolor: (theme) =>
            alpha(
              theme.palette[config.color.split('.')[0]]?.main || theme.palette.primary.main,
              0.12
            ),
        }}
      >
        <Iconify icon={config.icon} width={22} />
      </Avatar>

      {/* Texts Content */}
      <ListItemText
        disableTypography
        primary={
          <Stack direction="row" alignItems="center" spacing={0.75} sx={{ mb: 0.5 }}>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: isRead ? 600 : 700,
                color: 'text.primary',
                fontSize: '0.875rem',
                lineHeight: 1.3,
                flexGrow: 1,
              }}
            >
              {notification.title}
            </Typography>

            {!isRead && (
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  bgcolor: 'info.main',
                  flexShrink: 0,
                }}
              />
            )}
          </Stack>
        }
        secondary={
          <Stack spacing={0.5}>
            {notification.message && (
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.8125rem',
                  lineHeight: 1.4,
                  wordBreak: 'break-word',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {notification.message}
              </Typography>
            )}

            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ pt: 0.25 }}>
              <Typography
                variant="caption"
                sx={{
                  color: 'text.disabled',
                  fontSize: '0.72rem',
                }}
              >
                {fToNow(notification.createdAt)}
              </Typography>

              {!isRead && (
                <Tooltip title={t('common.mark_read', 'Mark as read')} arrow>
                  <IconButton
                    size="small"
                    onClick={onMarkRead}
                    sx={{
                      p: 0.5,
                      color: 'text.disabled',
                      '&:hover': {
                        color: 'primary.main',
                        bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                      },
                    }}
                  >
                    <Iconify icon="solar:check-circle-bold-duotone" width={18} />
                  </IconButton>
                </Tooltip>
              )}
            </Stack>
          </Stack>
        }
      />
    </ListItemButton>
  );
}

NotificationItem.propTypes = {
  notification: PropTypes.shape({
    _id: PropTypes.string,
    id: PropTypes.string,
    title: PropTypes.string,
    message: PropTypes.string,
    type: PropTypes.string,
    isRead: PropTypes.bool,
    is_read: PropTypes.bool,
    createdAt: PropTypes.string,
  }).isRequired,
  isRead: PropTypes.bool.isRequired,
  config: PropTypes.shape({
    color: PropTypes.string,
    icon: PropTypes.string,
  }).isRequired,
  onClick: PropTypes.func.isRequired,
  onMarkRead: PropTypes.func.isRequired,
};
