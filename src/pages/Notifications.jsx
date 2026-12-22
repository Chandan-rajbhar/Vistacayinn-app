import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  CalendarCheck,
  CreditCard,
  Info,
  CheckCheck,
  ChevronRight,
} from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import EmptyState from '../components/common/EmptyState';
import { SkeletonNotificationCard } from '../components/common/Skeleton';
import {
  fetchNotifications,
  getCachedNotifications,
  markNotificationRead,
} from '../services/notificationService';

const TYPE_ICONS = {
  booking: CalendarCheck,
  checkin: Bell,
  payment: CreditCard,
  property: Info,
};

export default function Notifications() {
  const navigate = useNavigate();
  const cached = getCachedNotifications();
  const [items, setItems] = useState(() => cached || []);
  const [loading, setLoading] = useState(() => !cached);
  const [error, setError] = useState('');

  const loadNotifications = useCallback((force = false) => {
    const existing = !force ? getCachedNotifications() : null;
    if (existing) {
      setItems(existing);
      setLoading(false);
      setError('');
      return;
    }
    setLoading(true);
    setError('');
    fetchNotifications()
      .then((data) => {
        setItems(data);
      })
      .catch((err) => {
        setError(err.message || 'Could not load notifications.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const handleOpenNotification = async (notification) => {
    if (!notification.read) {
      await markNotificationRead(notification.id);
      setItems((prev) =>
        prev.map((n) => (n.id === notification.id ? { ...n, read: true } : n))
      );
    }
    if (notification.route) {
      navigate(notification.route);
    }
  };

  const handleMarkAllRead = async () => {
    const unread = items.filter((n) => !n.read);
    await Promise.all(unread.map((n) => markNotificationRead(n.id)));
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = items.filter((n) => !n.read).length;

  return (
    <MainLayout headerTitle="Notifications" showBack>
      <div className="p-4 space-y-2.5">
        {!loading && !error && items.length > 0 && (
          <div className="flex items-center justify-between text-xs px-0.5 pb-0.5">
            <span className="text-vc-secondary">
              {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up'}
            </span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllRead}
                className="inline-flex items-center gap-1 font-medium text-vc-orange hover:underline"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                Mark all read
              </button>
            )}
          </div>
        )}

        {loading ? (
          <div className="space-y-2.5">
            <SkeletonNotificationCard />
            <SkeletonNotificationCard />
            <SkeletonNotificationCard />
            <SkeletonNotificationCard />
          </div>
        ) : error ? (
          <EmptyState
            icon={Bell}
            title="Could not load notifications"
            description={error}
            actionLabel="Try again"
            onAction={() => loadNotifications(true)}
          />
        ) : items.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="No notifications yet"
            description="Booking confirmations, payment updates, and check-in reminders will appear here."
          />
        ) : (
          items.map((n) => {
            const Icon = TYPE_ICONS[n.type] || Bell;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => handleOpenNotification(n)}
                className={`w-full text-left p-2.5 rounded-xl border shadow-card cursor-pointer transition-all active:scale-[0.99] flex items-center gap-2.5 ${
                  n.read
                    ? 'bg-white border-black/5 hover:bg-vc-canvas/60'
                    : 'bg-white border-vc-orange/35 hover:bg-vc-orange/5'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    n.read
                      ? 'bg-vc-canvas text-vc-secondary'
                      : 'bg-vc-orange/15 text-vc-orange'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    {!n.read && (
                      <span
                        aria-label="Unread"
                        className="w-1.5 h-1.5 rounded-full bg-vc-orange shrink-0"
                      />
                    )}
                    <h3 className="text-xs font-semibold text-vc-primary truncate">
                      {n.title}
                    </h3>
                  </div>
                  <p className="text-[11px] text-vc-secondary mt-0.5 line-clamp-1">
                    {n.message}
                  </p>
                  <p className="text-[10px] text-vc-muted mt-0.5">{n.date}</p>
                </div>

                <ChevronRight className="w-4 h-4 text-vc-muted shrink-0" />
              </button>
            );
          })
        )}
      </div>
    </MainLayout>
  );
}
