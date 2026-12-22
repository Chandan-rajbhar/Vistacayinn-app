import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Share2,
  MapPin,
  BedDouble,
  Bath,
  Users,
  Maximize2,
  Clock,
  UtensilsCrossed,
  Shirt,
  Waves,
  ShieldCheck,
  Check,
  X,
  ArrowRight,
  ExternalLink,
  Info,
  ChevronLeft,
} from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import PropertyGallery from '../components/properties/PropertyGallery';
import Amenities from '../components/properties/Amenities';
import { SkeletonPropertyDetails } from '../components/common/Skeleton';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';
import { fetchPropertyById, getCachedPropertyById } from '../services/propertyService';
import { useBooking } from '../hooks/useBooking';
import { calculateStayPricing, formatCurrency } from '../utils/priceCalculator';
import { AMENITIES } from '../data/amenities';

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { draft, updateDraft } = useBooking();

  const cached = getCachedPropertyById(id);
  const [property, setProperty] = useState(() => cached);
  const [loading, setLoading] = useState(() => !cached);
  const [error, setError] = useState('');
  const [checkIn, setCheckIn] = useState(() =>
    cached ? (draft.propertyId === cached.id && draft.checkIn ? draft.checkIn : cached.sampleCheckIn) : ''
  );
  const [checkOut, setCheckOut] = useState(() =>
    cached ? (draft.propertyId === cached.id && draft.checkOut ? draft.checkOut : cached.sampleCheckOut) : ''
  );
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [expandDesc, setExpandDesc] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);

  const loadProperty = React.useCallback(
    (force = false) => {
      const existing = !force ? getCachedPropertyById(id) : null;
      if (existing) {
        setProperty(existing);
        setCheckIn(draft.propertyId === existing.id && draft.checkIn ? draft.checkIn : existing.sampleCheckIn);
        setCheckOut(draft.propertyId === existing.id && draft.checkOut ? draft.checkOut : existing.sampleCheckOut);
        setLoading(false);
        setError('');
        return Promise.resolve();
      }
      setLoading(true);
      setError('');
      return fetchPropertyById(id)
        .then((data) => {
          setProperty(data);
          if (data) {
            setCheckIn(draft.propertyId === data.id && draft.checkIn ? draft.checkIn : data.sampleCheckIn);
            setCheckOut(draft.propertyId === data.id && draft.checkOut ? draft.checkOut : data.sampleCheckOut);
          }
        })
        .catch((err) => {
          setError(err.message || 'Could not load property details.');
        })
        .finally(() => {
          setLoading(false);
        });
    },
    [id, draft.propertyId, draft.checkIn, draft.checkOut]
  );

  useEffect(() => {
    loadProperty();
  }, [loadProperty]);

  if (loading) {
    return (
      <MainLayout hideBottomNav>
        <SkeletonPropertyDetails />
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout headerTitle="Property Details" showBack>
        <div className="p-4">
          <EmptyState
            title="Could not load property"
            description={error}
            actionLabel="Try again"
            onAction={() => loadProperty(true)}
          />
        </div>
      </MainLayout>
    );
  }

  if (!property) {
    return (
      <MainLayout headerTitle="Property Not Found" showBack>
        <div className="p-4">
          <EmptyState
            title="Property not found"
            description="This unit may no longer be available."
            actionLabel="Browse Properties"
            onAction={() => navigate('/explore')}
          />
        </div>
      </MainLayout>
    );
  }

  const pricing = calculateStayPricing(property, checkIn, checkOut);

  const handleBookNow = () => {
    updateDraft({
      propertyId: property.id,
      checkIn,
      checkOut,
      guests: Math.min(draft.guests || 2, property.maxGuests),
    });
    navigate(`/booking/${property.id}`);
  };

  const handleShare = async () => {
    const shareData = {
      title: property.title,
      text: `Check out Unit ${property.unit} at Vista Cay Resort`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      // User cancelled share dialog
    }
  };

  const specs = [
    { icon: BedDouble, value: `${property.bedrooms} BR`, sub: `${property.beds} beds` },
    { icon: Bath, value: `${property.bathrooms} Bath`, sub: 'Full' },
    { icon: Users, value: `${property.maxGuests}`, sub: 'Guests' },
    ...(property.squareFootage
      ? [{ icon: Maximize2, value: `${property.squareFootage}`, sub: 'sq ft' }]
      : []),
  ];

  const rules = [
    { label: `Max ${property.maxGuests} guests`, allowed: true },
    { label: 'Children & infants welcome', allowed: property.childrenWelcome !== false },
    { label: property.petsAllowed ? 'Pets allowed' : 'No pets allowed', allowed: Boolean(property.petsAllowed) },
    { label: property.smokingAllowed ? 'Smoking allowed' : 'No smoking', allowed: Boolean(property.smokingAllowed) },
    { label: property.eventsAllowed ? 'Events allowed' : 'No parties or events', allowed: Boolean(property.eventsAllowed) },
  ];

  const isLongDesc = (property.description || '').length > 180;

  return (
    <MainLayout hideBottomNav>
      <div className="pb-4">
        {/* Hero Gallery */}
        <div className="relative">
          <PropertyGallery
            images={property.images}
            title={property.unit}
            heightClass="h-56"
            dotsBottomClass="bottom-3"
          />

          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-sm active:scale-95 transition text-vc-primary"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="absolute top-3 right-3 flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share property"
              className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-sm active:scale-95 transition text-vc-primary"
            >
              {copied ? <Check className="w-4 h-4 text-vc-success" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* App Content Body */}
        <div className="relative z-10 bg-vc-canvas px-4 pt-3 space-y-3">
          {/* Title & Quick Specs */}
          <div className="bg-white rounded-2xl border border-black/5 p-3.5 shadow-card space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-vc-orange">
                  Vista Cay Resort
                </span>
                <span className="text-[11px] font-medium text-vc-secondary bg-vc-canvas px-2 py-0.5 rounded-full border border-black/5">
                  {formatCurrency(property.baseNightPrice)}/night base
                </span>
              </div>
              <h2 className="text-base font-semibold text-vc-primary leading-snug">
                {property.title}
              </h2>
              <p className="flex items-center gap-1 text-xs text-vc-secondary">
                <MapPin className="w-3.5 h-3.5 text-vc-orange shrink-0" />
                {property.location} • 32819
              </p>
            </div>

            <div className={`grid gap-2 ${specs.length === 4 ? 'grid-cols-4' : 'grid-cols-3'}`}>
              {specs.map(({ icon: Icon, value, sub }) => (
                <div
                  key={sub}
                  className="bg-vc-canvas rounded-xl py-2 px-1.5 text-center border border-black/5 flex flex-col items-center gap-0.5"
                >
                  <div className="w-6 h-6 rounded-full bg-vc-orange/10 text-vc-orange flex items-center justify-center">
                    <Icon className="w-3 h-3" />
                  </div>
                  <span className="text-[11px] font-semibold text-vc-primary leading-none mt-0.5">
                    {value}
                  </span>
                  <span className="text-[10px] text-vc-tertiary leading-none">{sub}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Segmented Tabs to avoid long scrolling */}
          <div className="bg-white rounded-2xl p-1 border border-black/5 shadow-card grid grid-cols-3 gap-1">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'amenities', label: 'Amenities' },
              { id: 'rules', label: 'Rules' },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 rounded-xl text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-vc-orange text-white shadow-sm'
                      : 'text-vc-secondary hover:text-vc-primary hover:bg-vc-canvas'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-3 animate-screen-in">
              {/* About this property */}
              <section className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-1.5 shadow-card">
                <h3 className="text-xs font-semibold text-vc-primary">About this home</h3>
                <p
                  className={`text-xs text-vc-secondary leading-relaxed ${
                    !expandDesc && isLongDesc ? 'line-clamp-3' : ''
                  }`}
                >
                  {property.description}
                </p>
                {isLongDesc && (
                  <button
                    type="button"
                    onClick={() => setExpandDesc((v) => !v)}
                    className="text-xs font-semibold text-vc-orange hover:underline"
                  >
                    {expandDesc ? 'Show less' : 'Read more'}
                  </button>
                )}
              </section>

              {/* Location */}
              <section className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-2 shadow-card">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold text-vc-primary">Location &amp; Nearby</h3>
                  {property.lat && property.lng && (
                    <a
                      href={`https://maps.google.com/?q=${property.lat},${property.lng}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-vc-link bg-vc-canvas px-2.5 py-1 rounded-full border border-black/5 hover:underline"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Google Maps
                    </a>
                  )}
                </div>
                <p className="text-xs text-vc-secondary leading-relaxed">
                  Vista Cay Resort, Orlando, FL 32819 — adjacent to the Orange County Convention Center,
                  10–15 min to Universal Orlando &amp; Epic Universe, 15–20 min to Walt Disney World.
                </p>
              </section>
            </div>
          )}

          {activeTab === 'amenities' && (
            <div className="space-y-3 animate-screen-in">
              {/* Amenities */}
              <section className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-2.5 shadow-card">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-vc-primary">What this home offers</h3>
                  <button
                    type="button"
                    onClick={() => setShowAllAmenities((s) => !s)}
                    className="text-xs font-semibold text-vc-orange hover:underline"
                  >
                    {showAllAmenities ? 'Show less' : `Show all (${AMENITIES.length})`}
                  </button>
                </div>
                <Amenities limit={showAllAmenities ? undefined : 6} />
              </section>

              {/* Kitchen, Laundry & Resort Facilities */}
              <section className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-3 shadow-card">
                <h3 className="text-xs font-semibold text-vc-primary">Home &amp; Resort Facilities</h3>

                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-vc-orange/10 text-vc-orange flex items-center justify-center shrink-0">
                    <UtensilsCrossed className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-vc-primary">Kitchen</h4>
                    <p className="text-[11px] text-vc-secondary mt-0.5 leading-relaxed">
                      {property.kitchenInfo}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-2 border-t border-black/5">
                  <div className="w-7 h-7 rounded-lg bg-vc-orange/10 text-vc-orange flex items-center justify-center shrink-0">
                    <Shirt className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-vc-primary">Laundry</h4>
                    <p className="text-[11px] text-vc-secondary mt-0.5 leading-relaxed">
                      {property.laundryInfo}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-2 border-t border-black/5">
                  <div className="w-7 h-7 rounded-lg bg-vc-orange/10 text-vc-orange flex items-center justify-center shrink-0">
                    <Waves className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-vc-primary">Resort Amenities</h4>
                    <p className="text-[11px] text-vc-secondary mt-0.5 leading-relaxed">
                      {property.resortInfo}
                    </p>
                  </div>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'rules' && (
            <div className="space-y-3 animate-screen-in">
              {/* House Rules & Check-in */}
              <section className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-3 shadow-card">
                <h3 className="text-xs font-semibold text-vc-primary flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-vc-orange" />
                  House Rules &amp; Check-in
                </h3>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-vc-canvas rounded-xl p-2.5 border border-black/5 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-vc-orange shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-wide text-vc-tertiary">
                        Check-in
                      </span>
                      <span className="font-semibold text-vc-primary">{property.checkInTime}</span>
                    </div>
                  </div>
                  <div className="bg-vc-canvas rounded-xl p-2.5 border border-black/5 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-vc-orange shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-wide text-vc-tertiary">
                        Check-out
                      </span>
                      <span className="font-semibold text-vc-primary">{property.checkOutTime}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {rules.map((rule) => (
                    <span
                      key={rule.label}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                        rule.allowed
                          ? 'bg-vc-canvas text-vc-primary border-black/5'
                          : 'bg-vc-subtle/60 text-vc-secondary border-transparent'
                      }`}
                    >
                      {rule.allowed ? (
                        <Check className="w-3 h-3 text-vc-success" />
                      ) : (
                        <X className="w-3 h-3 text-vc-tertiary" />
                      )}
                      {rule.label}
                    </span>
                  ))}
                </div>

                {property.cancellationPolicy && (
                  <div className="flex items-start gap-2 rounded-xl bg-vc-canvas p-2.5 border border-black/5 text-[11px] text-vc-secondary leading-relaxed">
                    <Info className="w-3.5 h-3.5 text-vc-orange shrink-0 mt-0.5" />
                    <span>{property.cancellationPolicy}</span>
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom Booking Bar */}
      <div className="sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-black/5 rounded-t-2xl px-4 pt-3 pb-3.5 flex items-center justify-between gap-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
        <div className="min-w-0">
          <span className="text-xl font-bold tracking-tight text-vc-primary leading-none">
            {formatCurrency(pricing?.total)}
          </span>
        </div>
        <Button
          size="md"
          disabled={!checkIn || !checkOut}
          onClick={handleBookNow}
          className="px-6 py-3 rounded-2xl shadow-[0_6px_16px_rgba(233,114,0,0.32)] shrink-0"
        >
          Book Now
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </MainLayout>
  );
}
