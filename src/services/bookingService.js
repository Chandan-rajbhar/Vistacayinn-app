import { apiRequest, isLiveBackendConfigured } from './api';

const BOOKINGS_KEY = 'vci_bookings';

export async function fetchBookings() {
  if (isLiveBackendConfigured()) {
    return apiRequest('/bookings');
  }
  try {
    return JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]');
  } catch {
    return [];
  }
}

export async function createBooking(bookingPayload) {
  if (isLiveBackendConfigured()) {
    return apiRequest('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingPayload),
    });
  }

  await new Promise((r) => setTimeout(r, 400));
  const reference = 'VCI-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  const newBooking = {
    ...bookingPayload,
    id: 'bk-' + Date.now(),
    reference,
    status: 'upcoming',
    createdAt: new Date().toISOString(),
    isDemoBooking: true,
  };
  const existing = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]');
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify([newBooking, ...existing]));
  return newBooking;
}

export async function cancelBooking(bookingId) {
  if (isLiveBackendConfigured()) {
    return apiRequest(`/bookings/${bookingId}/cancel`, { method: 'POST' });
  }
  const existing = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]');
  const updated = existing.map((b) =>
    b.id === bookingId ? { ...b, status: 'cancelled', cancelledAt: new Date().toISOString() } : b
  );
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
  return updated.find((b) => b.id === bookingId);
}
