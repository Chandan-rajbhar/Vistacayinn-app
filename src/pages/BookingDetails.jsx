import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  Copy,
  Mail,
  Moon,
  Phone,
  ShieldCheck,
  User,
  Users,
  XCircle,
} from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import { SkeletonBookingDetails } from '../components/common/Skeleton';
import { useBooking } from '../hooks/useBooking';
import { formatDateShort } from '../utils/dateHelpers';
import { formatCurrency } from '../utils/priceCalculator';

export default function BookingDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const {
    bookings,
    loadingBookings,
    bookingsError,
    cancelExistingBooking,
    refreshBookings,
  } = useBooking();
  const [copiedRef, setCopiedRef] = useState(false);

  const booking =
    bookings.find((b) => String(b.id) === String(id)) || location.state?.booking;

  if (loadingBookings && !booking) {
    return (
      <MainLayout headerTitle="Booking Details" showBack hideBottomNav>
        <SkeletonBookingDetails />
      </MainLayout>
    );
  }

  if (bookingsError && !booking) {
    return (
      <MainLayout headerTitle="Booking Details" showBack hideBottomNav>
        <div className="p-4">
          <EmptyState
            title="Could not load booking details"
            description={bookingsError}
            actionLabel="Try again"
            onAction={() => refreshBookings({ force: true })}
          />
        </div>
      </MainLayout>
    );
  }

  if (!booking) {
    return (
      <MainLayout headerTitle="Booking Details" showBack hideBottomNav>
        <div className="p-6 text-center space-y-4">
          <p className="text-sm text-vc-secondary">Booking not found.</p>
          <Button onClick={() => navigate('/bookings')}>Back to My Bookings</Button>
        </div>
      </MainLayout>
    );
  }

  const pricing = booking.pricing || {};
  const status = booking.status || 'upcoming';

  const statusStyles =
    status === 'cancelled'
      ? 'bg-[#f5dcdc] text-vc-error'
      : status === 'completed'
        ? 'bg-vc-subtle text-vc-secondary'
        : 'bg-[#e6f6ec] text-vc-success';

  const handleCopyReference = async () => {
    if (!booking.reference || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(booking.reference);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 1600);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <MainLayout headerTitle="Booking Details" showBack hideBottomNav>
      <div className="flex-1 flex flex-col justify-between p-3 gap-2.5 overflow-hidden">
        <div className="space-y-2.5">
          {/* Compact Hero Property Card */}
          <div className="bg-white rounded-2xl border border-black/5 overflow-hidden shadow-card">
            <div className="relative h-24 bg-vc-subtle">
              <img
                src={booking.propertyImage}
                alt={booking.propertyUnit}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/25" />

              <div className="absolute top-2 left-2.5 right-2.5 flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full shadow-sm ${statusStyles}`}
                >
                  {status}
                </span>

                <button
                  type="button"
                  onClick={handleCopyReference}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-[10px] font-semibold text-vc-primary shadow-sm active:scale-95 transition"
                  title="Copy booking reference"
                >
                  <span className="text-vc-orange">{booking.reference}</span>
                  {copiedRef ? (
                    <Check className="w-3 h-3 text-vc-success" />
                  ) : (
                    <Copy className="w-3 h-3 text-vc-muted" />
                  )}
                </button>
              </div>

              <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between gap-2 text-white">
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-orange-300">
                    Unit {booking.propertyUnit}
                  </p>
                  <h2 className="text-sm font-semibold leading-tight truncate">
                    {booking.propertyTitle}
                  </h2>
                </div>
                {booking.propertyId && (
                  <button
                    type="button"
                    onClick={() => navigate(`/property/${booking.propertyId}`)}
                    className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/20 backdrop-blur-sm text-[10px] font-medium text-white hover:bg-white/30 transition"
                  >
                    <Building2 className="w-3 h-3" />
                    Property
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Stay Schedule Card */}
          <div className="bg-white rounded-2xl border border-black/5 p-3 space-y-2 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-vc-primary">Stay Schedule</h3>
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-vc-orange/10 text-vc-orange text-[10px] font-semibold">
                  <Moon className="w-2.5 h-2.5" />
                  {booking.nights} {booking.nights === 1 ? 'night' : 'nights'}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-vc-canvas text-vc-primary text-[10px] font-semibold">
                  <Users className="w-2.5 h-2.5 text-vc-orange" />
                  {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 bg-vc-canvas rounded-xl px-3 py-2">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-wider text-vc-muted">
                  Check-in
                </p>
                <p className="text-xs font-semibold text-vc-primary">
                  {formatDateShort(booking.checkIn)}
                </p>
                <p className="text-[10px] text-vc-secondary flex items-center gap-1">
                  <Clock className="w-2.5 h-2.5 text-vc-orange" />
                  4:00 PM
                </p>
              </div>

              <div className="w-6 h-6 rounded-full bg-white border border-black/5 flex items-center justify-center text-vc-orange shadow-sm">
                <ArrowRight className="w-3 h-3" />
              </div>

              <div className="text-right">
                <p className="text-[9px] font-semibold uppercase tracking-wider text-vc-muted">
                  Check-out
                </p>
                <p className="text-xs font-semibold text-vc-primary">
                  {formatDateShort(booking.checkOut)}
                </p>
                <p className="text-[10px] text-vc-secondary inline-flex items-center justify-end gap-1">
                  <Clock className="w-2.5 h-2.5 text-vc-orange" />
                  10:00 AM
                </p>
              </div>
            </div>
          </div>

          {/* Guest Information Card */}
          <div className="bg-white rounded-2xl border border-black/5 p-3 space-y-1.5 shadow-card text-[11px]">
            <h3 className="text-xs font-semibold text-vc-primary">Guest Information</h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <User className="w-3.5 h-3.5 text-vc-orange shrink-0" />
                <span className="font-medium text-vc-primary truncate">
                  {booking.guestDetails?.fullName || '—'}
                </span>
              </div>
              <div className="flex items-center justify-end gap-1.5 min-w-0">
                <Phone className="w-3.5 h-3.5 text-vc-orange shrink-0" />
                <span className="font-medium text-vc-primary truncate">
                  {booking.guestDetails?.phone || '—'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 min-w-0">
              <Mail className="w-3.5 h-3.5 text-vc-orange shrink-0" />
              <span className="text-vc-secondary truncate">
                {booking.guestDetails?.email || '—'}
              </span>
            </div>
            {booking.guestDetails?.specialRequests && (
              <p className="text-[10px] text-vc-secondary bg-vc-canvas rounded-lg px-2 py-1 truncate">
                Note: {booking.guestDetails.specialRequests}
              </p>
            )}
          </div>

          {/* Price Summary Card */}
          <div className="bg-white rounded-2xl border border-black/5 p-3 space-y-1 shadow-card text-[11px]">
            <div className="flex items-center justify-between pb-0.5">
              <h3 className="text-xs font-semibold text-vc-primary">Price Summary</h3>
              <span className="text-[10px] font-medium text-vc-muted">USD</span>
            </div>

            {pricing.nightlyRate != null && (
              <div className="flex justify-between">
                <span className="text-vc-secondary">
                  {formatCurrency(pricing.nightlyRate)} × {pricing.nights || booking.nights} nights
                </span>
                <span className="font-medium text-vc-primary">
                  {formatCurrency(pricing.accommodationSubtotal)}
                </span>
              </div>
            )}
            {pricing.cleaningFee != null && (
              <div className="flex justify-between">
                <span className="text-vc-secondary">Cleaning fee</span>
                <span className="font-medium text-vc-primary">
                  {formatCurrency(pricing.cleaningFee)}
                </span>
              </div>
            )}
            {pricing.resortFee != null && (
              <div className="flex justify-between">
                <span className="text-vc-secondary">
                  Resort fee ({pricing.nights || booking.nights} nights)
                </span>
                <span className="font-medium text-vc-primary">
                  {formatCurrency(pricing.resortFee)}
                </span>
              </div>
            )}
            {pricing.taxes != null && (
              <div className="flex justify-between">
                <span className="text-vc-secondary">Taxes (12.5%)</span>
                <span className="font-medium text-vc-primary">
                  {formatCurrency(pricing.taxes)}
                </span>
              </div>
            )}

            <div className="pt-2 mt-1 border-t border-dashed border-black/15 flex items-center justify-between">
              <span className="text-xs font-semibold text-vc-primary">Total</span>
              <span className="text-sm font-bold text-vc-orange">
                {formatCurrency(pricing.total)}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Policy & Actions */}
        <div className="space-y-2 pt-0.5">
          <div className="flex items-center gap-2 px-1 text-[10px] text-vc-secondary">
            <ShieldCheck className="w-3.5 h-3.5 text-vc-orange shrink-0" />
            <span>Standard cancellation applies per property terms.</span>
          </div>

          <div className="flex gap-2.5">
            <Button size="sm" variant="outline" fullWidth onClick={() => navigate('/contact')}>
              <Phone className="w-3.5 h-3.5" /> Support
            </Button>
            {status === 'upcoming' && (
              <Button
                size="sm"
                variant="danger"
                fullWidth
                onClick={() => cancelExistingBooking(booking.id)}
              >
                <XCircle className="w-3.5 h-3.5" /> Cancel Booking
              </Button>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
