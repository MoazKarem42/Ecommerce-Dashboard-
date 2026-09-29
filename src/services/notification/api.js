const NotificationApiEndpoints = {
  getUnreadCount: async () => ({ count: 0 }),
  getNotifications: async () => ({ notifications: [] }),
  markAsRead: async () => ({}),
  markAllAsRead: async () => ({}),
};

export default NotificationApiEndpoints;
