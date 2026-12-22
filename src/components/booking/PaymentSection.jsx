import React from 'react';
import { CreditCard, ShieldCheck, Info } from 'lucide-react';
import { isLiveBackendConfigured } from '../../services/api';
import { formatCurrency } from '../../utils/priceCalculator';

export default function PaymentSection({ total, paymentMethod, onChangeMethod }) {
  const isLive = isLiveBackendConfigured();

  return (
    <div className="bg-white rounded-2xl border border-black/5 p-4 space-y-3.5 shadow-card">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-vc-primary">Payment Method</h3>
        <span className="inline-flex items-center gap-1 text-[11px] text-vc-success font-medium">
          <ShieldCheck className="w-3.5 h-3.5" /> Encrypted
        </span>
      </div>

      {!isLive && (
        <div className="flex items-start gap-2 bg-vc-canvas border border-black/10 rounded-xl p-3 text-xs text-vc-secondary">
          <Info className="w-4 h-4 text-vc-orange shrink-0 mt-0.5" />
          <span>
            Development preview mode: live payment gateway credentials are not connected. Submitting
            creates a local reservation preview without charging any card.
          </span>
        </div>
      )}

      <div className="space-y-2">
        <label className="flex items-center justify-between p-3 rounded-xl border border-vc-orange bg-vc-orange/5 cursor-pointer">
          <div className="flex items-center gap-2.5">
            <input
              type="radio"
              name="paymentMethod"
              value="card"
              checked={paymentMethod === 'card'}
              onChange={(e) => onChangeMethod(e.target.value)}
              className="text-vc-orange focus:ring-vc-orange"
            />
            <CreditCard className="w-4 h-4 text-vc-primary" />
            <span className="text-xs font-medium text-vc-primary">Credit or Debit Card</span>
          </div>
          <span className="text-xs font-semibold text-vc-primary">{formatCurrency(total)}</span>
        </label>
      </div>
    </div>
  );
}
