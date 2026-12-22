import React from 'react';
import {
  MapPin,
  Users,
  Sparkles,
  BadgeDollarSign,
  Headphones,
  HeartHandshake,
} from 'lucide-react';
import { WHY_CHOOSE_FEATURES, DIRECT_BOOKING_BENEFITS } from '../../data/amenities';

const ICONS = {
  MapPin,
  Users,
  Sparkles,
  BadgeDollarSign,
  Headphones,
  HeartHandshake,
};

export default function BenefitsSection() {
  return (
    <div className="space-y-6 px-4 pb-6">
      <section className="bg-white rounded-2xl border border-black/5 p-4 space-y-3.5 shadow-card">
        <div>
          <h2 className="text-base font-medium text-vc-primary">Why Choose Vista Cay Inn?</h2>
          <p className="text-xs text-vc-secondary">One Resort. Every Reason to Visit Orlando.</p>
        </div>
        <div className="space-y-3">
          {WHY_CHOOSE_FEATURES.map((item) => {
            const Icon = ICONS[item.icon] || Sparkles;
            return (
              <div key={item.id} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-vc-orange/10 text-vc-orange flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-vc-primary">{item.title}</h3>
                  <p className="text-xs text-vc-secondary leading-relaxed mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-black/5 p-4 space-y-3.5 shadow-card">
        <div>
          <h2 className="text-base font-medium text-vc-primary">Get more when you book direct</h2>
          <p className="text-xs text-vc-secondary">Direct booking benefits with Vista Cay Inn</p>
        </div>
        <div className="space-y-3">
          {DIRECT_BOOKING_BENEFITS.map((item) => {
            const Icon = ICONS[item.icon] || BadgeDollarSign;
            return (
              <div key={item.id} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-vc-canvas text-vc-primary flex items-center justify-center shrink-0 border border-black/5">
                  <Icon className="w-4 h-4 text-vc-orange" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-vc-primary">{item.title}</h3>
                  <p className="text-xs text-vc-secondary leading-relaxed mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
