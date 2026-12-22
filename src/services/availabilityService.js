import { apiRequest, isLiveBackendConfigured } from './api';
import { getNightsBetween, hasBlockedOverlap } from '../utils/dateHelpers';
import { PROPERTIES } from '../data/properties';

export async function checkAvailability(propertyId, checkIn, checkOut) {
  if (isLiveBackendConfigured()) {
    return apiRequest(`/availability?propertyId=${propertyId}&checkIn=${checkIn}&checkOut=${checkOut}`);
  }

  const property = PROPERTIES.find((p) => p.id === propertyId);
  if (!property) return { available: false, reason: 'Property not found.' };

  if (!checkIn || !checkOut) {
    return { available: false, reason: 'Please select check-in and check-out dates.' };
  }
  const nights = getNightsBetween(checkIn, checkOut);
  if (nights < (property.minNights || 2)) {
    return {
      available: false,
      reason: `Minimum stay is ${property.minNights || 2} nights.`,
    };
  }
  if (hasBlockedOverlap(checkIn, checkOut, property.blockedRanges)) {
    return {
      available: false,
      reason: 'Selected dates include unavailable nights. Please choose open dates.',
    };
  }

  // Also check existing local bookings so double-booking is prevented
  const localBookings = JSON.parse(localStorage.getItem('vci_bookings') || '[]');
  const activeForUnit = localBookings.filter(
    (b) => b.propertyId === propertyId && b.status !== 'cancelled'
  );
  const bookingOverlap = activeForUnit.some((b) => checkIn < b.checkOut && checkOut > b.checkIn);
  if (bookingOverlap) {
    return {
      available: false,
      reason: 'These dates are already reserved in your bookings.',
    };
  }

  return { available: true, nights };
}
