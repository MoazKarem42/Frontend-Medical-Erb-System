import Cookies from 'js-cookie';
import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { useTranslation } from 'react-i18next';
import { useMemo, useState, useEffect, useContext, useCallback, createContext } from 'react';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { socketService } from 'src/services/socket.service';
import NotificationApiEndpoints from 'src/services/notification/api';

// ----------------------------------------------------------------------

export const NotificationContext = createContext(null);

// ----------------------------------------------------------------------

export const getNotificationLink = (notification) => {
  if (!notification) return null;

  const rawModel =
    notification.relatedModel ||
    notification.related_model ||
    notification.model ||
    '';
  const model = String(rawModel).trim().toLowerCase();

  const id =
    notification.relatedId ||
    notification.related_id ||
    notification.entityId ||
    notification.targetId ||
    '';

  switch (model) {
    case 'appointment':
    case 'appointments':
      return id ? paths.dashboard.appointments.details(id) : paths.dashboard.appointments.root;

    case 'invoice':
    case 'invoices':
      return id ? paths.dashboard.invoices.details(id) : paths.dashboard.invoices.root;

    case 'payment':
    case 'payments':
      return id ? paths.dashboard.payments.details(id) : paths.dashboard.payments.root;

    case 'patient':
    case 'patients':
      return id ? paths.dashboard.patients.details(id) : paths.dashboard.patients.root;

    case 'doctor':
    case 'doctors':
      return id ? paths.dashboard.doctors.details(id) : paths.dashboard.doctors.root;

    default: {
      // Fallback inference using notification type
      const type = String(notification.type || '').toLowerCase();
      if (type.includes('appointment')) {
        return id ? paths.dashboard.appointments.details(id) : paths.dashboard.appointments.root;
      }
      if (type.includes('invoice')) {
        return id ? paths.dashboard.invoices.details(id) : paths.dashboard.invoices.root;
      }
      if (type.includes('payment')) {
        return id ? paths.dashboard.payments.details(id) : paths.dashboard.payments.root;
      }
      return null;
    }
  }
};

const getNotificationTypeConfig = (type) => {
  switch (type) {
    case 'appointment_created':
      return {
        defaultTitle: 'New Appointment Booked',
        variant: 'info',
        icon: 'solar:calendar-add-bold-duotone',
        color: 'info.main',
        bgcolor: 'info.lighter',
      };
    case 'appointment_status_changed':
      return {
        defaultTitle: 'Appointment Status Changed',
        variant: 'warning',
        icon: 'solar:calendar-mark-bold-duotone',
        color: 'warning.main',
        bgcolor: 'warning.lighter',
      };
    case 'invoice_created':
      return {
        defaultTitle: 'New Invoice Generated',
        variant: 'info',
        icon: 'solar:bill-list-bold-duotone',
        color: 'primary.main',
        bgcolor: 'primary.lighter',
      };
    case 'payment_received':
      return {
        defaultTitle: 'Payment Received',
        variant: 'success',
        icon: 'solar:wallet-money-bold-duotone',
        color: 'success.main',
        bgcolor: 'success.lighter',
      };
    default:
      return {
        defaultTitle: 'New Notification',
        variant: 'info',
        icon: 'solar:bell-bing-bold-duotone',
        color: 'primary.main',
        bgcolor: 'primary.lighter',
      };
  }
};

const formatNotificationItem = (item) => {
  if (!item || typeof item !== 'object') return null;

  const id = item._id || item.id || item.notif_id || `${Date.now()}-${Math.random()}`;
  const isRead = Boolean(item.isRead ?? item.is_read);

  return {
    ...item,
    id,
    _id: id,
    title: item.title || 'Notification',
    message: item.message || item.description || item.body || '',
    isRead,
    is_read: isRead,
    type: item.type || '',
    relatedModel: item.relatedModel || item.related_model || item.model || '',
    relatedId: item.relatedId || item.related_id || item.entityId || '',
    createdAt: item.createdAt || item.created_at || new Date().toISOString(),
  };
};

const extractNotificationsList = (res) => {
  if (Array.isArray(res)) return res;
  if (Array.isArray(res?.notifications)) return res.notifications;
  if (Array.isArray(res?.data)) return res.data;
  if (Array.isArray(res?.data?.notifications)) return res.data.notifications;
  if (Array.isArray(res?.results)) return res.results;
  return [];
};

const extractUnreadCount = (res) => {
  if (typeof res === 'number') return res;
  if (typeof res?.count === 'number') return res.count;
  if (typeof res?.unreadCount === 'number') return res.unreadCount;
  if (typeof res?.data === 'number') return res.data;
  if (typeof res?.data?.count === 'number') return res.data.count;
  if (typeof res?.data?.unreadCount === 'number') return res.data.unreadCount;
  return 0;
};

// ----------------------------------------------------------------------

export function NotificationProvider({ children }) {
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslation();

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [initialLoaded, setInitialLoaded] = useState(false);

  // Fetch initial unread count (lightweight call for header badge)
  const fetchUnreadCount = useCallback(async () => {
    try {
      const res = await NotificationApiEndpoints.getUnreadCount();
      const count = extractUnreadCount(res);
      setUnreadCount(count);
    } catch (error) {
      console.warn('[NotificationProvider] Failed to fetch unread count:', error);
    }
  }, []);

  // Fetch notifications list
  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    try {
      const res = await NotificationApiEndpoints.getNotifications();
      const list = extractNotificationsList(res)
        .map(formatNotificationItem)
        .filter(Boolean);

      setNotifications(list);

      // Reconcile unread count if list was retrieved
      const computedUnread = list.filter((n) => !n.isRead).length;
      if (computedUnread !== undefined) {
        setUnreadCount(computedUnread);
      }
    } catch (error) {
      console.warn('[NotificationProvider] Failed to fetch notifications list:', error);
    } finally {
      setLoading(false);
      setInitialLoaded(true);
    }
  }, []);

  // Initial load
  useEffect(() => {
    const token =
      Cookies.get('access_token') ||
      (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

    if (token) {
      fetchUnreadCount();
      fetchNotifications();
    }
  }, [fetchUnreadCount, fetchNotifications]);

  // Socket Connection and Event Subscription
  useEffect(() => {
    const token =
      Cookies.get('access_token') ||
      (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

    if (!token) return undefined;

    // Connect to socket with JWT auth
    socketService.connect(token);

    // Handler strictly for "new_notification"
    const handleNewNotification = (data) => {
      const incomingRaw = data?.notification || data?.data || data;
      const formatted = formatNotificationItem(incomingRaw);

      if (!formatted) return;

      // Ensure marked unread
      formatted.isRead = false;
      formatted.is_read = false;

      // Prepend to notifications state
      setNotifications((prev) => {
        const filtered = prev.filter(
          (item) => String(item.id || item._id) !== String(formatted.id || formatted._id)
        );
        return [formatted, ...filtered];
      });

      // Increment badge count
      setUnreadCount((prev) => prev + 1);

      // Trigger Toast Alert
      const config = getNotificationTypeConfig(formatted.type);
      const toastTitle = formatted.title || config.defaultTitle;
      const toastMessage = formatted.message;
      const displayContent = toastMessage ? `${toastTitle}: ${toastMessage}` : toastTitle;

      enqueueSnackbar(displayContent, {
        variant: config.variant,
        autoHideDuration: 6000,
      });
    };

    const unsubscribe = socketService.on('new_notification', handleNewNotification);

    return () => {
      unsubscribe();
    };
  }, [enqueueSnackbar]);

  // Mark a single notification as read
  const markAsRead = useCallback(async (notificationId) => {
    if (!notificationId) return;

    // Optimistically mark as read in local state
    setNotifications((prev) =>
      prev.map((item) =>
        String(item.id || item._id) === String(notificationId)
          ? { ...item, isRead: true, is_read: true }
          : item
      )
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));

    try {
      await NotificationApiEndpoints.markAsRead(notificationId);
    } catch (error) {
      console.warn('[NotificationProvider] Failed to mark notification as read:', error);
    }
  }, []);

  // Mark all notifications as read
  const markAllAsRead = useCallback(async () => {
    // Optimistically update all to read
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, isRead: true, is_read: true }))
    );
    setUnreadCount(0);

    try {
      await NotificationApiEndpoints.markAllAsRead();
      enqueueSnackbar(
        t('common.all_notifications_marked_read', 'All notifications marked as read'),
        { variant: 'success' }
      );
    } catch (error) {
      console.error('[NotificationProvider] Failed to mark all notifications as read:', error);
      enqueueSnackbar(
        t('common.failed_to_mark_all_read', 'Failed to mark all as read'),
        { variant: 'error' }
      );
    }
  }, [enqueueSnackbar, t]);

  // Handle clicking a notification item
  const handleNotificationClick = useCallback(
    async (notification) => {
      if (!notification) return;

      const notifId = notification.id || notification._id;

      // Mark as read if currently unread
      if (!notification.isRead && notifId) {
        markAsRead(notifId);
      }

      // Navigate to related model/entity if link available
      const link = getNotificationLink(notification);
      if (link) {
        router.push(link);
      }
    },
    [markAsRead, router]
  );

  const memoizedValue = useMemo(
    () => ({
      notifications,
      unreadCount,
      loading,
      initialLoaded,
      fetchNotifications,
      fetchUnreadCount,
      markAsRead,
      markAllAsRead,
      handleNotificationClick,
      getNotificationTypeConfig,
      getNotificationLink,
    }),
    [
      notifications,
      unreadCount,
      loading,
      initialLoaded,
      fetchNotifications,
      fetchUnreadCount,
      markAsRead,
      markAllAsRead,
      handleNotificationClick,
    ]
  );

  return (
    <NotificationContext.Provider value={memoizedValue}>
      {children}
    </NotificationContext.Provider>
  );
}

NotificationProvider.propTypes = {
  children: PropTypes.node,
};

// ----------------------------------------------------------------------

export function useNotificationContext() {
  const context = useContext(NotificationContext);

  if (!context) {
    return {
      notifications: [],
      unreadCount: 0,
      loading: false,
      initialLoaded: false,
      fetchNotifications: () => {},
      fetchUnreadCount: () => {},
      markAsRead: () => {},
      markAllAsRead: () => {},
      handleNotificationClick: () => {},
      getNotificationTypeConfig,
      getNotificationLink,
    };
  }

  return context;
}
