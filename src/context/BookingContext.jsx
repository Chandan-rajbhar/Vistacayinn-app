import React, { createContext, useState, useEffect, useCallback } from 'react';
import { fetchBookings, createBooking, cancelBooking } from '../services/bookingService';

export const BookingContext = createContext(null);

const DRAFT_KEY = 'vci_booking_draft';

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [bookingsError, setBookingsError] = useState('');
  const [draft, setDraft] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null') || {
          propertyId: null,
          checkIn: '',
          checkOut: '',
          guests: 2,
          guestDetails: {
            fullName: '',
            email: '',
            phone: '',
            specialRequests: '',
          },
        }
      );
    } catch {
      return {
        propertyId: null,
        checkIn: '',
        checkOut: '',
        guests: 2,
        guestDetails: { fullName: '', email: '', phone: '', specialRequests: '' },
      };
    }
  });

  const refreshBookings = useCallback(async ({ force = false } = {}) => {
    if (force || bookings.length === 0) {
      setLoadingBookings(true);
    }
    setBookingsError('');
    try {
      const data = await fetchBookings();
      setBookings(data);
    } catch (err) {
      setBookingsError(err.message || 'Unable to load bookings.');
    } finally {
      setLoadingBookings(false);
    }
  }, [bookings.length]);

  useEffect(() => {
    refreshBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateDraft = useCallback((patch) => {
    setDraft((prev) => {
      const next = { ...prev, ...patch };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clearDraft = useCallback(() => {
    const empty = {
      propertyId: null,
      checkIn: '',
      checkOut: '',
      guests: 2,
      guestDetails: { fullName: '', email: '', phone: '', specialRequests: '' },
    };
    setDraft(empty);
    localStorage.removeItem(DRAFT_KEY);
  }, []);

  const submitBooking = useCallback(async (payload) => {
    const created = await createBooking(payload);
    setBookings((prev) => [created, ...prev]);
    return created;
  }, []);

  const cancelExistingBooking = useCallback(async (bookingId) => {
    const updated = await cancelBooking(bookingId);
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? updated : b)));
    return updated;
  }, []);

  return (
    <BookingContext.Provider
      value={{
        bookings,
        loadingBookings,
        bookingsError,
        draft,
        updateDraft,
        clearDraft,
        submitBooking,
        cancelExistingBooking,
        refreshBookings,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}
