import React from 'react';
import { BRAND } from '../../data/properties';

export default function HeroSection() {
  return (
    <section className="relative h-56 w-full overflow-hidden">
      <img
        src={BRAND.heroImage}
        alt="Vista Cay Resort Orlando"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/15" />
      <div className="absolute inset-0 px-5 pt-5 pb-9 flex flex-col justify-end text-white">
        <span className="inline-block self-start text-[11px] font-medium uppercase tracking-wider bg-vc-orange px-2.5 py-0.5 rounded-full mb-2">
          Vista Cay Resort • Orlando, FL
        </span>
        <h2 className="text-lg font-medium leading-snug">
          {BRAND.tagline}
        </h2>
      </div>
    </section>
  );
}
