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
      <div className="p-2.5 pt-2 space-y-2">
        <div className="bg-white rounded-2xl border border-black/5 p-3 text-center space-y-1.5 shadow-card">
          <div className="w-10 h-10 rounded-full bg-vc-success/10 text-vc-success flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="text-base font-semibold text-vc-primary">
            {booking.isDemoBooking ? 'Reservation Preview Saved' : 'Booking Confirmed'}
          </h2>
          <p className="text-[11px] text-vc-secondary">
            Reference:{' '}
            <span className="font-semibold text-vc-primary">{booking.reference}</span>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-black/5 p-3 space-y-2 shadow-card text-[11px]">
          <div className="flex gap-2.5 items-center pb-2 border-b border-black/5">
            <img
              src={booking.propertyImage}
              alt={booking.propertyUnit}
              className="w-12 h-12 rounded-xl object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[10px] font-semibold text-vc-orange uppercase tracking-wide">
                Unit {booking.propertyUnit}
              </p>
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
          <div className="pt-1.5 border-t border-black/5 flex justify-between text-xs font-semibold text-vc-primary">
            <span>Total</span>
            <span className="tabular-nums">{formatCurrency(booking.pricing?.total)}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="secondary"
            fullWidth
            size="sm"
            className="h-9 px-2.5"
            onClick={() => navigate('/home')}
          >
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span>Back to Home</span>
          </Button>
          <Button
            fullWidth
            size="sm"
            className="h-9 px-2.5 shadow-[0_4px_12px_rgba(233,114,0,0.28)]"
            onClick={() => navigate('/bookings')}
          >
            <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
            <span>View My Bookings</span>
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}
