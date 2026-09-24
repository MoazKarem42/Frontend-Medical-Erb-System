import HttpHelpers from '../helpers';

// ----------------------------------------------------------------------

const resolveEndpoint = (path) => {
  const baseURL = HttpHelpers.authenticatedAxios?.defaults?.baseURL || '';
  const clean = path.replace(/^\/+/, '');
  if (baseURL.replace(/\/+$/, '').endsWith('/api')) {
    return clean;
  }
  return `api/${clean}`;
};

const NotificationApiEndpoints = {
  /**
   * Fetches the notifications list (sorted newest first with computed isRead).
   * Endpoint: GET /api/notifications
   */
  getNotifications: (params) =>
    HttpHelpers.authenticatedAxios
      .get(resolveEndpoint('notifications'), { params })
      .then((response) => response.data),

  /**
   * Lightweight endpoint called on initial header load for the badge number.
   * Endpoint: GET /api/notifications/unread-count
   */
  getUnreadCount: () =>
    HttpHelpers.authenticatedAxios
      .get(resolveEndpoint('notifications/unread-count'))
      .then((response) => response.data),

  /**
   * Marks a single clicked notification as read.
   * Endpoint: PATCH /api/notifications/:id/read
   */
  markAsRead: (notificationId) =>
    HttpHelpers.authenticatedAxios
      .patch(resolveEndpoint(`notifications/${notificationId}/read`))
      .then((response) => response.data),

  /**
   * Marks all unread notifications in the branch as read when clicking the header action.
   * Endpoint: PATCH /api/notifications/read-all
   */
  markAllAsRead: () =>
    HttpHelpers.authenticatedAxios
      .patch(resolveEndpoint('notifications/read-all'))
      .then((response) => response.data),
};

export default NotificationApiEndpoints;
