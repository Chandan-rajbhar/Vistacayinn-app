import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarCheck, Phone, XCircle } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';
import { SkeletonBookingCard } from '../components/common/Skeleton';
import { useBooking } from '../hooks/useBooking';
import { formatDateShort } from '../utils/dateHelpers';
import { formatCurrency } from '../utils/priceCalculator';

const TABS = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'completed', label: 'Completed' },
  { id: 'cancelled', label: 'Cancelled' },
];

export default function MyBookings() {
  const navigate = useNavigate();
  const {
    bookings,
    loadingBookings,
    bookingsError,
    cancelExistingBooking,
    refreshBookings,
  } = useBooking();
  const [activeTab, setActiveTab] = useState('upcoming');

  const filtered = bookings.filter((b) => (b.status || 'upcoming') === activeTab);

  return (
    <MainLayout headerTitle="My Bookings">
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-3 gap-1.5 bg-white p-1 rounded-xl border border-black/5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 rounded-lg text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-vc-orange text-white'
                  : 'text-vc-secondary hover:text-vc-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loadingBookings ? (
          <div className="space-y-3.5">
            <SkeletonBookingCard />
            <SkeletonBookingCard />
          </div>
        ) : bookingsError ? (
          <EmptyState
            icon={CalendarCheck}
            title="Could not load bookings"
            description={bookingsError}
            actionLabel="Try again"
            onAction={() => refreshBookings({ force: true })}
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={CalendarCheck}
            title={`No ${activeTab} bookings`}
            description="Browse our Orlando condos at Vista Cay Resort to plan your stay."
            actionLabel="Explore Properties"
            onAction={() => navigate('/explore')}
          />
        ) : (
          <div className="space-y-3.5">
            {filtered.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-3 shadow-card"
              >
                <div className="flex gap-3">
                  <img
                    src={booking.propertyImage}
                    alt={booking.propertyUnit}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-vc-orange">
                        {booking.reference}
                      </span>
                      <span
                        className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                          booking.status === 'cancelled'
                            ? 'bg-[#f5dcdc] text-vc-error'
                            : 'bg-vc-success/10 text-vc-success'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                    <h3 className="text-sm font-medium text-vc-primary truncate mt-0.5">
                      Unit {booking.propertyUnit} — {booking.propertyTitle}
                    </h3>
                    <p className="text-xs text-vc-secondary mt-0.5">
                      {formatDateShort(booking.checkIn)} – {formatDateShort(booking.checkOut)} •{' '}
                      {booking.guests} guests
                    </p>
                    <p className="text-xs font-semibold text-vc-primary mt-1">
                      Total: {formatCurrency(booking.pricing?.total)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-black/5">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => navigate(`/bookings/${booking.id}`, { state: { booking } })}
                  >
                    View Details
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => navigate('/contact')}>
                    <Phone className="w-3.5 h-3.5" /> Support
                  </Button>
                  {booking.status === 'upcoming' && (
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => cancelExistingBooking(booking.id)}
                    >
                      <XCircle className="w-3.5 h-3.5" /> Cancel
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
