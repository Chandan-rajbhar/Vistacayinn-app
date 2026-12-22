import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Users, AlertCircle, User, Mail, Phone } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import BookingSteps from '../components/booking/BookingSteps';
import GuestForm from '../components/booking/GuestForm';
import BookingSummary from '../components/booking/BookingSummary';
import PaymentSection from '../components/booking/PaymentSection';
import AvailabilityCalendar from '../components/properties/AvailabilityCalendar';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import { SkeletonBookingFlow } from '../components/common/Skeleton';
import { fetchPropertyById, getCachedPropertyById } from '../services/propertyService';
import { processPayment } from '../services/paymentService';
import { useBooking } from '../hooks/useBooking';
import { useAuth } from '../hooks/useAuth';
import { calculateStayPricing } from '../utils/priceCalculator';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { draft, updateDraft, submitBooking, clearDraft } = useBooking();

  const cachedProperty = getCachedPropertyById(id);
  const [property, setProperty] = useState(() => cachedProperty);
  const [loading, setLoading] = useState(() => !cachedProperty);
  const [loadError, setLoadError] = useState('');
  const [step, setStep] = useState(1);

  const [checkIn, setCheckIn] = useState(draft.checkIn || cachedProperty?.sampleCheckIn || '');
  const [checkOut, setCheckOut] = useState(draft.checkOut || cachedProperty?.sampleCheckOut || '');
  const [guests, setGuests] = useState(draft.guests || 2);
  const [guestDetails, setGuestDetails] = useState({
    fullName: draft.guestDetails?.fullName || user?.fullName || '',
    email: draft.guestDetails?.email || user?.email || '',
    phone: draft.guestDetails?.phone || user?.phone || '',
    specialRequests: draft.guestDetails?.specialRequests || '',
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [errors] = useState({});
  const [availabilityError, setAvailabilityError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const topRef = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step]);

  const loadBookingProperty = React.useCallback(
    (force = false) => {
      const existing = !force ? getCachedPropertyById(id) : null;
      if (existing) {
        setProperty(existing);
        if (!checkIn) setCheckIn(existing.sampleCheckIn);
        if (!checkOut) setCheckOut(existing.sampleCheckOut);
        setLoading(false);
        setLoadError('');
        return;
      }
      setLoading(true);
      setLoadError('');
      fetchPropertyById(id)
        .then((data) => {
          setProperty(data);
          if (data) {
            if (!checkIn) setCheckIn(data.sampleCheckIn);
            if (!checkOut) setCheckOut(data.sampleCheckOut);
          }
        })
        .catch((err) => {
          setLoadError(err.message || 'Unable to load booking details.');
        })
        .finally(() => {
          setLoading(false);
        });
    },
    [id]
  );

  useEffect(() => {
    loadBookingProperty();
  }, [loadBookingProperty]);

  if (loading) {
    return (
      <MainLayout hideBottomNav>
        <SkeletonBookingFlow />
      </MainLayout>
    );
  }

  if (loadError) {
    return (
      <MainLayout headerTitle="Booking" showBack hideBottomNav>
        <div className="p-4">
          <EmptyState
            title="Could not load booking"
            description={loadError}
            actionLabel="Try again"
            onAction={() => loadBookingProperty(true)}
          />
        </div>
      </MainLayout>
    );
  }

  if (!property) {
    return (
      <MainLayout headerTitle="Booking">
        <div className="p-4 text-center text-sm text-vc-secondary">Property not found.</div>
      </MainLayout>
    );
  }

  const pricing = calculateStayPricing(property, checkIn, checkOut);

  const handleNextFromStep1 = () => {
    setAvailabilityError('');
    updateDraft({ propertyId: property.id, checkIn, checkOut, guests });
    setStep(2);
  };

  const handleNextFromStep2 = () => {
    updateDraft({ guestDetails });
    setStep(3);
  };

  const handleConfirmBooking = async () => {
    setSubmitting(true);
    setAvailabilityError('');
    try {
      const paymentResult = await processPayment({
        amount: pricing.total,
        bookingDraft: { propertyId: property.id, checkIn, checkOut, guests },
      });

      const created = await submitBooking({
        propertyId: property.id,
        propertyUnit: property.unit,
        propertyTitle: property.title,
        propertyImage: property.images[0],
        checkIn,
        checkOut,
        guests,
        nights: pricing.nights,
        pricing,
        guestDetails,
        payment: paymentResult,
      });

      clearDraft();
      navigate('/booking-confirmation', { state: { booking: created }, replace: true });
    } catch (err) {
      setAvailabilityError(err.message || 'Could not complete booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MainLayout hideBottomNav>
      <div ref={topRef} />
      <BookingSteps currentStep={step} />

      <div className="p-2.5 pt-2 space-y-2">
        {availabilityError && (
          <div className="flex items-center gap-2 p-2 rounded-xl bg-[#f5dcdc] text-vc-error text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{availabilityError}</span>
          </div>
        )}

        <div key={step} className="animate-screen-in">
          {step === 1 && (
            <div className="space-y-2">
              <div className="bg-white rounded-2xl border border-black/5 p-2.5 space-y-2 shadow-card">
                <div className="flex items-center justify-between">
                  <h3 className="text-[13px] font-semibold text-vc-primary">
                    Select Dates &amp; Guests
                  </h3>
                  <span className="text-[10px] font-medium text-vc-tertiary">
                    Max {property.maxGuests} guests
                  </span>
                </div>
                <AvailabilityCalendar
                  property={property}
                  checkIn={checkIn}
                  checkOut={checkOut}
                  onChangeDates={(ci, co) => {
                    setCheckIn(ci);
                    setCheckOut(co);
                  }}
                />
                <div className="pt-1.5 border-t border-black/5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-vc-primary">
                    <Users className="w-3.5 h-3.5 text-vc-orange" />
                    Guests
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Decrease guests"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="w-7 h-7 rounded-lg bg-vc-canvas hover:bg-vc-subtle border border-black/10 font-semibold text-xs flex items-center justify-center transition-colors"
                    >
                      -
                    </button>
                    <span className="w-5 text-center text-xs font-semibold tabular-nums">
                      {guests}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase guests"
                      onClick={() => setGuests((g) => Math.min(property.maxGuests, g + 1))}
                      className="w-7 h-7 rounded-lg bg-vc-canvas hover:bg-vc-subtle border border-black/10 font-semibold text-xs flex items-center justify-center transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <BookingSummary
                property={property}
                checkIn={checkIn}
                checkOut={checkOut}
                guests={guests}
                pricing={pricing}
                hideStayDetails
              />

              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="secondary"
                  fullWidth
                  size="sm"
                  className="h-9"
                  onClick={() => navigate(-1)}
                >
                  Back
                </Button>
                <Button fullWidth size="sm" className="h-9 px-2.5" onClick={handleNextFromStep1}>
                  Continue to Guest Details
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-2">
              <GuestForm
                guestDetails={guestDetails}
                errors={errors}
                onChange={setGuestDetails}
              />
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="secondary"
                  fullWidth
                  size="sm"
                  className="h-9"
                  onClick={() => setStep(1)}
                >
                  Back
                </Button>
                <Button
                  fullWidth
                  size="sm"
                  className="h-9"
                  onClick={handleNextFromStep2}
                >
                  Review Summary
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-2">
              <BookingSummary
                property={property}
                checkIn={checkIn}
                checkOut={checkOut}
                guests={guests}
                pricing={pricing}
              />
              <div className="bg-white rounded-2xl border border-black/5 p-2.5 space-y-1.5 shadow-card">
                <div className="flex items-center justify-between">
                  <h4 className="text-[13px] font-semibold text-vc-primary">Guest Contact</h4>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-[11px] font-medium text-vc-orange hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="bg-vc-canvas rounded-xl px-2.5 py-1.5 space-y-1 text-[11px]">
                  <div className="flex items-center gap-2 text-vc-primary font-medium">
                    <User className="w-3.5 h-3.5 text-vc-orange shrink-0" />
                    <span className="truncate">{guestDetails.fullName || 'Guest'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-vc-secondary">
                    <Mail className="w-3.5 h-3.5 text-vc-muted shrink-0" />
                    <span className="truncate">{guestDetails.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-vc-secondary">
                    <Phone className="w-3.5 h-3.5 text-vc-muted shrink-0" />
                    <span>{guestDetails.phone}</span>
                  </div>
                  {guestDetails.specialRequests && (
                    <p className="pt-1 border-t border-black/5 text-vc-secondary italic">
                      “{guestDetails.specialRequests}”
                    </p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="secondary"
                  fullWidth
                  size="sm"
                  className="h-9"
                  onClick={() => setStep(2)}
                >
                  Back
                </Button>
                <Button fullWidth size="sm" className="h-9" onClick={() => setStep(4)}>
                  Proceed to Payment
                </Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-2">
              <PaymentSection
                total={pricing.total}
                paymentMethod={paymentMethod}
                onChangeMethod={setPaymentMethod}
              />
              <BookingSummary
                property={property}
                checkIn={checkIn}
                checkOut={checkOut}
                guests={guests}
                pricing={pricing}
              />
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="secondary"
                  fullWidth
                  size="sm"
                  className="h-9"
                  onClick={() => setStep(3)}
                >
                  Back
                </Button>
                <Button
                  fullWidth
                  size="sm"
                  className="h-9"
                  loading={submitting}
                  onClick={handleConfirmBooking}
                >
                  Complete Reservation
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
