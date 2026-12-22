import { getNightsBetween } from './dateHelpers';

/**
 * Dynamically calculates stay pricing using property rates, cleaning fee,
 * resort fee, and Orlando/Florida transient rental taxes (12.5%).
 */
export function calculateStayPricing(property, checkIn, checkOut) {
  if (!property) return null;
  const nights = getNightsBetween(checkIn, checkOut) || property.sampleNights || 3;
  const nightlyRate = property.baseNightPrice || 140;
  const accommodationSubtotal = nightlyRate * nights;
  const cleaningFee = property.cleaningFee || 165;
  const resortFee = (property.resortFeePerNight || 25) * nights;
  const preTaxSubtotal = accommodationSubtotal + cleaningFee + resortFee;
  const taxRate = property.taxRate ?? 0.125;
  const taxes = Math.round(preTaxSubtotal * taxRate);
  const total = preTaxSubtotal + taxes;

  return {
    nights,
    nightlyRate,
    accommodationSubtotal,
    cleaningFee,
    resortFee,
    preTaxSubtotal,
    taxes,
    total,
    perNightAllIn: Math.round(total / nights),
  };
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount || 0);
}
