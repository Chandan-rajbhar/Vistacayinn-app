import React from 'react';
import { formatDateFull } from '../../utils/dateHelpers';
import { formatCurrency } from '../../utils/priceCalculator';

export default function BookingSummary({ property, checkIn, checkOut, guests, pricing }) {
  if (!property || !pricing) return null;

  return (
    <div className="bg-white rounded-2xl border border-black/5 p-4 space-y-4 shadow-card">
      <div className="flex gap-3 items-center pb-3 border-b border-black/5">
        <img
          src={property.images[0]}
          alt={property.unit}
          className="w-16 h-16 rounded-xl object-cover shrink-0"
        />
        <div className="min-w-0">
          <p className="text-xs font-semibold text-vc-orange">Unit {property.unit}</p>
          <h3 className="text-sm font-medium text-vc-primary truncate">{property.title}</h3>
          <p className="text-xs text-vc-secondary">{property.location}</p>
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-vc-secondary">Check-in</span>
          <span className="font-medium text-vc-primary">{formatDateFull(checkIn)} (4:00 PM)</span>
        </div>
        <div className="flex justify-between">
          <span className="text-vc-secondary">Check-out</span>
          <span className="font-medium text-vc-primary">{formatDateFull(checkOut)} (10:00 AM)</span>
        </div>
        <div className="flex justify-between">
          <span className="text-vc-secondary">Guests</span>
          <span className="font-medium text-vc-primary">{guests} guests</span>
        </div>
      </div>

      <div className="pt-3 border-t border-black/5 space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-vc-secondary">
            {formatCurrency(pricing.nightlyRate)} × {pricing.nights} nights
          </span>
          <span className="text-vc-primary">{formatCurrency(pricing.accommodationSubtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-vc-secondary">Cleaning fee</span>
          <span className="text-vc-primary">{formatCurrency(pricing.cleaningFee)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-vc-secondary">Resort fee ({pricing.nights} nights)</span>
          <span className="text-vc-primary">{formatCurrency(pricing.resortFee)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-vc-secondary">Florida &amp; Orange County taxes (12.5%)</span>
          <span className="text-vc-primary">{formatCurrency(pricing.taxes)}</span>
        </div>
        <div className="pt-2.5 border-t border-black/10 flex justify-between text-sm font-semibold text-vc-primary">
          <span>Total (USD)</span>
          <span>{formatCurrency(pricing.total)}</span>
        </div>
      </div>
    </div>
  );
}
