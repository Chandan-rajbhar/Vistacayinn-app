import React from 'react';
import Input from '../common/Input';
import { User, Mail, Phone } from 'lucide-react';

export default function GuestForm({ guestDetails, errors, onChange }) {
  const update = (field, value) => {
    onChange({ ...guestDetails, [field]: value });
  };

  return (
    <div className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-2.5 shadow-card">
      <h3 className="text-[13px] font-semibold text-vc-primary">Primary Guest Details</h3>
      <Input
        label="Full Name"
        icon={User}
        placeholder="Jane Doe"
        value={guestDetails.fullName}
        onChange={(e) => update('fullName', e.target.value)}
        error={errors.fullName}
      />
      <Input
        label="Email Address"
        type="email"
        icon={Mail}
        placeholder="jane@example.com"
        value={guestDetails.email}
        onChange={(e) => update('email', e.target.value)}
        error={errors.email}
      />
      <Input
        label="Phone Number"
        type="tel"
        icon={Phone}
        placeholder="+1 (407) 555-0123"
        value={guestDetails.phone}
        onChange={(e) => update('phone', e.target.value)}
        error={errors.phone}
      />
      <div>
        <label className="block text-xs font-medium text-vc-secondary mb-1">
          Special Requests (optional)
        </label>
        <textarea
          rows={2}
          placeholder="Early check-in request, crib, ground floor preference..."
          value={guestDetails.specialRequests || ''}
          onChange={(e) => update('specialRequests', e.target.value)}
          className="w-full rounded-xl bg-vc-canvas border border-black/10 px-3 py-2 text-sm text-vc-primary placeholder:text-vc-muted focus:outline-none focus:border-vc-primary focus:bg-white transition-colors"
        />
      </div>
    </div>
  );
}
