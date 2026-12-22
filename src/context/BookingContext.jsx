import React, { createContext, useState, useEffect, useCallback } from 'react';
import { fetchBookings, createBooking, cancelBooking } from '../services/bookingService';

export const BookingContext = createContext(null);

const DRAFT_KEY = 'vci_booking_draft';

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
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

  const refreshBookings = useCallback(async () => {
    setLoadingBookings(true);
    try {
      const data = await fetchBookings();
      setBookings(data);
    } finally {
      setLoadingBookings(false);
    }
  }, []);

  useEffect(() => {
    refreshBookings();
  }, [refreshBookings]);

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
