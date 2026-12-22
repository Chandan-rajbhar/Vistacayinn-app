import { apiRequest, isLiveBackendConfigured } from './api';

export async function processPayment({ amount, currency = 'USD', bookingDraft }) {
  if (isLiveBackendConfigured()) {
    return apiRequest('/payments/intent', {
      method: 'POST',
      body: JSON.stringify({ amount, currency, bookingDraft }),
    });
  }

  // Clearly marked development payment simulation (no real card charge occurs)
  await new Promise((r) => setTimeout(r, 450));
  return {
    paymentId: 'demo_pay_' + Date.now(),
    status: 'demo_authorized',
    isDemo: true,
    amount,
    currency,
  };
}
