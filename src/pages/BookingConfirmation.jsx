import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, CalendarCheck, Home } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/common/Button';
import { formatDateFull } from '../utils/dateHelpers';
import { formatCurrency } from '../utils/priceCalculator';

export default function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;

  if (!booking) {
    return (
      <MainLayout headerTitle="Confirmation" showBack>
        <div className="p-6 text-center space-y-4">
          <p className="text-sm text-vc-secondary">No recent booking found.</p>
          <Button onClick={() => navigate('/home')}>Go to Home</Button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout headerTitle="Booking Confirmation" hideBottomNav>
      <div className="p-3.5 space-y-3">
        <div className="bg-white rounded-2xl border border-black/5 p-4 text-center space-y-2 shadow-card">
          <div className="w-12 h-12 rounded-full bg-vc-success/10 text-vc-success flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h2 className="text-lg font-semibold text-vc-primary">
            {booking.isDemoBooking ? 'Reservation Preview Saved' : 'Booking Confirmed'}
          </h2>
          <p className="text-xs text-vc-secondary">
            Reference:{' '}
            <span className="font-semibold text-vc-primary">{booking.reference}</span>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-2.5 shadow-card text-xs">
          <div className="flex gap-2.5 items-center pb-2.5 border-b border-black/5">
            <img
              src={booking.propertyImage}
              alt={booking.propertyUnit}
              className="w-14 h-14 rounded-xl object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-vc-orange">Unit {booking.propertyUnit}</p>
              <p className="text-xs font-semibold text-vc-primary truncate">{booking.propertyTitle}</p>
            </div>
          </div>

          <div className="flex justify-between">
            <span className="text-vc-secondary">Check-in</span>
            <span className="font-medium text-vc-primary">{formatDateFull(booking.checkIn)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-vc-secondary">Check-out</span>
            <span className="font-medium text-vc-primary">{formatDateFull(booking.checkOut)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-vc-secondary">Guests</span>
            <span className="font-medium text-vc-primary">{booking.guests} guests</span>
          </div>
          <div className="pt-2 border-t border-black/5 flex justify-between text-sm font-semibold text-vc-primary">
            <span>Total</span>
            <span>{formatCurrency(booking.pricing?.total)}</span>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <Button
            fullWidth
            size="lg"
            onClick={() => navigate('/bookings')}
            className="rounded-2xl shadow-[0_6px_16px_rgba(233,114,0,0.32)]"
          >
            <CalendarCheck className="w-4 h-4" />
            View My Bookings
          </Button>
          <Button variant="secondary" fullWidth onClick={() => navigate('/home')} className="rounded-2xl">
            <Home className="w-4 h-4" />
            Back to Home
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}
