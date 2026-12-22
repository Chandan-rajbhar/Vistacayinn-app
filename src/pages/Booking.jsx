import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Users, AlertCircle } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import BookingSteps from '../components/booking/BookingSteps';
import GuestForm from '../components/booking/GuestForm';
import BookingSummary from '../components/booking/BookingSummary';
import PaymentSection from '../components/booking/PaymentSection';
import AvailabilityCalendar from '../components/properties/AvailabilityCalendar';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import { fetchPropertyById } from '../services/propertyService';
import { processPayment } from '../services/paymentService';
import { useBooking } from '../hooks/useBooking';
import { useAuth } from '../hooks/useAuth';
import { calculateStayPricing } from '../utils/priceCalculator';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { draft, updateDraft, submitBooking, clearDraft } = useBooking();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);

  const [checkIn, setCheckIn] = useState(draft.checkIn || '');
  const [checkOut, setCheckOut] = useState(draft.checkOut || '');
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

  useEffect(() => {
    fetchPropertyById(id).then((data) => {
      setProperty(data);
      if (data) {
        if (!checkIn) setCheckIn(data.sampleCheckIn);
        if (!checkOut) setCheckOut(data.sampleCheckOut);
      }
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <MainLayout showBack hideBottomNav>
        <Loader label="Loading booking details..." />
      </MainLayout>
    );
  }

  if (!property) {
    return (
      <MainLayout headerTitle="Booking" showBack>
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
    <MainLayout showBack hideBottomNav>
      <BookingSteps currentStep={step} />

      <div className="p-4 space-y-4 pb-8">
        {availabilityError && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-[#f5dcdc] text-vc-error text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{availabilityError}</span>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-black/5 p-4 space-y-3 shadow-card">
              <h3 className="text-sm font-semibold text-vc-primary">
                Select Dates &amp; Guests
              </h3>
              <AvailabilityCalendar
                property={property}
                checkIn={checkIn}
                checkOut={checkOut}
                onChangeDates={(ci, co) => {
                  setCheckIn(ci);
                  setCheckOut(co);
                }}
              />
              <div className="pt-2 border-t border-black/5 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-medium text-vc-primary">
                  <Users className="w-4 h-4 text-vc-orange" />
                  Number of Guests (max {property.maxGuests})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="w-8 h-8 rounded-lg bg-vc-canvas border border-black/10 font-semibold text-sm"
                  >
                    -
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">{guests}</span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(property.maxGuests, g + 1))}
                    className="w-8 h-8 rounded-lg bg-vc-canvas border border-black/10 font-semibold text-sm"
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
            />

            <Button fullWidth size="lg" onClick={handleNextFromStep1}>
              Continue to Guest Details
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <GuestForm
              guestDetails={guestDetails}
              errors={errors}
              onChange={setGuestDetails}
            />
            <div className="flex gap-2.5">
              <Button variant="secondary" fullWidth onClick={() => setStep(1)}>
                Back
              </Button>
              <Button fullWidth onClick={handleNextFromStep2}>
                Review Summary
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <BookingSummary
              property={property}
              checkIn={checkIn}
              checkOut={checkOut}
              guests={guests}
              pricing={pricing}
            />
            <div className="bg-white rounded-2xl border border-black/5 p-4 space-y-1.5 text-xs shadow-card">
              <h4 className="font-semibold text-vc-primary">Guest Contact</h4>
              <p className="text-vc-secondary">{guestDetails.fullName}</p>
              <p className="text-vc-secondary">{guestDetails.email}</p>
              <p className="text-vc-secondary">{guestDetails.phone}</p>
            </div>
            <div className="flex gap-2.5">
              <Button variant="secondary" fullWidth onClick={() => setStep(2)}>
                Back
              </Button>
              <Button fullWidth onClick={() => setStep(4)}>
                Proceed to Payment
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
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
            <div className="flex gap-2.5">
              <Button variant="secondary" fullWidth onClick={() => setStep(3)}>
                Back
              </Button>
              <Button fullWidth loading={submitting} onClick={handleConfirmBooking}>
                Complete Reservation
              </Button>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
