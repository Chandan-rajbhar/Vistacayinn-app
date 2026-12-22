import React from 'react';
import { formatDateFull } from '../../utils/dateHelpers';
import { formatCurrency } from '../../utils/priceCalculator';

export default function BookingSummary({
  property,
  checkIn,
  checkOut,
  guests,
  pricing,
  hideStayDetails = false,
}) {
  if (!property || !pricing) return null;

  return (
    <div className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-2.5 shadow-card">
      <div className="flex gap-2.5 items-center pb-2.5 border-b border-black/5">
        <img
          src={property.images[0]}
          alt={property.unit}
          className="w-12 h-12 rounded-xl object-cover shrink-0"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] font-semibold text-vc-orange uppercase tracking-wide">
              Unit {property.unit}
            </p>
            <span className="text-[10px] font-semibold bg-vc-orange/10 text-vc-orange px-2 py-0.5 rounded-full shrink-0">
              {pricing.nights} {pricing.nights === 1 ? 'night' : 'nights'}
            </span>
          </div>
          <h3 className="text-xs font-semibold text-vc-primary truncate mt-0.5">
            {property.title}
          </h3>
          <p className="text-[11px] text-vc-secondary truncate">{property.location}</p>
        </div>
      </div>

      {!hideStayDetails && (
        <div className="bg-vc-canvas rounded-xl px-3 py-2 space-y-1 text-[11px]">
          <div className="flex justify-between gap-2">
            <span className="text-vc-secondary">Check-in</span>
            <span className="font-medium text-vc-primary text-right">
              {formatDateFull(checkIn)} (4:00 PM)
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-vc-secondary">Check-out</span>
            <span className="font-medium text-vc-primary text-right">
              {formatDateFull(checkOut)} (10:00 AM)
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-vc-secondary">Guests</span>
            <span className="font-medium text-vc-primary">
              {guests} {guests === 1 ? 'guest' : 'guests'}
            </span>
          </div>
        </div>
      )}

      <div className="space-y-1 text-[11px]">
        <div className="flex justify-between">
          <span className="text-vc-secondary">
            {formatCurrency(pricing.nightlyRate)} × {pricing.nights} nights
          </span>
          <span className="text-vc-primary tabular-nums">
            {formatCurrency(pricing.accommodationSubtotal)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-vc-secondary">Cleaning fee</span>
          <span className="text-vc-primary tabular-nums">
            {formatCurrency(pricing.cleaningFee)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-vc-secondary">Resort fee ({pricing.nights} nights)</span>
          <span className="text-vc-primary tabular-nums">
            {formatCurrency(pricing.resortFee)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-vc-secondary">Florida &amp; Orange County taxes (12.5%)</span>
          <span className="text-vc-primary tabular-nums">
            {formatCurrency(pricing.taxes)}
          </span>
        </div>
        <div className="pt-2 mt-1.5 border-t border-black/10 flex items-center justify-between text-xs font-semibold text-vc-primary">
          <span>Total (USD)</span>
          <span className="text-sm font-bold tabular-nums">{formatCurrency(pricing.total)}</span>
        </div>
      </div>
    </div>
  );
}
