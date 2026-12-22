import { apiRequest, isLiveBackendConfigured } from './api';

const READ_IDS_KEY = 'vci_read_notifications';

const STATIC_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'booking',
    title: 'Booking Confirmation — Unit 4024-205',
    message:
      'Your stay at Lakeside Luxury At Vista Cay Resort (Jan 11 – Jan 14, 2027) is confirmed. Door code will arrive 24 hours before check-in.',
    date: 'Today • 10:15 AM',
    route: '/bookings',
    read: false,
  },
  {
    id: 'notif-2',
    type: 'checkin',
    title: 'Check-In Reminder',
    message:
      'Check-in begins at 4:00 PM at Vista Cay Resort. Free on-site parking and clubhouse pool access are included with your stay.',
    date: 'Yesterday • 4:00 PM',
    route: '/property/682631651661972153',
    read: false,
  },
  {
    id: 'notif-3',
    type: 'payment',
    title: 'Direct Booking Savings Applied',
    message:
      'You saved on platform fees by booking directly with Vista Cay Inn. Your receipt and stay summary are available in My Bookings.',
    date: 'Dec 20, 2026',
    route: '/bookings',
    read: true,
  },
  {
    id: 'notif-4',
    type: 'property',
    title: 'Resort Amenities Update',
    message:
      'Heated zero-entry pools, hot tubs, and the Vista Cay Clubhouse fitness center are open daily from 7:00 AM to 10:00 PM.',
    date: 'Dec 18, 2026',
    route: '/explore',
    read: true,
  },
];

let notificationsCache = null;

export function getCachedNotifications() {
  return notificationsCache;
}

export async function fetchNotifications() {
  if (isLiveBackendConfigured()) {
    const data = await apiRequest('/notifications');
    notificationsCache = data;
    return data;
  }
  let readIds = [];
  try {
    readIds = JSON.parse(localStorage.getItem(READ_IDS_KEY) || '[]');
  } catch {
    readIds = [];
  }
  const result = STATIC_NOTIFICATIONS.map((n) => ({
    ...n,
    read: n.read || readIds.includes(n.id),
  }));
  notificationsCache = result;
  return result;
}

export async function markNotificationRead(id) {
  if (notificationsCache) {
    notificationsCache = notificationsCache.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
  }
  if (isLiveBackendConfigured()) {
    return apiRequest(`/notifications/${id}/read`, { method: 'PATCH' });
  }
  try {
    const readIds = JSON.parse(localStorage.getItem(READ_IDS_KEY) || '[]');
    if (!readIds.includes(id)) {
      localStorage.setItem(READ_IDS_KEY, JSON.stringify([...readIds, id]));
    }
  } catch {
    // ignore storage errors
  }
  return { id, read: true };
}
