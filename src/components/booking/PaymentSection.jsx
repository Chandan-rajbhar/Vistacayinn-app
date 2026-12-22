import React from 'react';
import { CreditCard, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../../utils/priceCalculator';

export default function PaymentSection({ total, paymentMethod, onChangeMethod }) {
  return (
    <div className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-2.5 shadow-card">
      <div className="flex items-center justify-between">
        <h3 className="text-[13px] font-semibold text-vc-primary">Payment Method</h3>
        <span className="inline-flex items-center gap-1 text-[10px] text-vc-success bg-vc-success/10 px-2 py-0.5 rounded-full font-medium">
          <ShieldCheck className="w-3 h-3" /> Encrypted
        </span>
      </div>

      <div className="space-y-2">
        <label className="flex items-center justify-between p-2.5 rounded-xl border border-vc-orange bg-vc-orange/5 cursor-pointer">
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
          <span className="text-xs font-bold text-vc-primary tabular-nums">
            {formatCurrency(total)}
          </span>
        </label>
      </div>
    </div>
  );
}
