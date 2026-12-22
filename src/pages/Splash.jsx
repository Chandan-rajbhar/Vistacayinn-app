import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BRAND } from '../data/properties';
import AuthLayout from '../layouts/AuthLayout';

export default function Splash({ onComplete }) {
  const navigate = useNavigate();

  const finishSplash = () => {
    if (onComplete) {
      onComplete();
    } else {
      navigate('/home', { replace: true });
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      finishSplash();
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AuthLayout>
      <div className="relative flex-1 flex flex-col items-center justify-between py-12 px-6 text-white overflow-hidden">
        <img
          src={BRAND.splashImage}
          alt="Vista Cay Resort Orlando"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/80" />

        <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center text-center animate-splash-in">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-card ring-1 ring-white/30 mb-5">
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-8 w-auto object-contain"
            />
          </div>

          <span className="inline-block text-[10px] font-medium uppercase tracking-wider bg-vc-orange/90 text-white px-2.5 py-0.5 rounded-full mb-3 shadow-sm">
            Vista Cay Resort • Orlando, FL
          </span>

          <h1 className="text-lg font-medium leading-snug tracking-tight max-w-[260px] text-white drop-shadow-sm">
            {BRAND.tagline}
          </h1>
          <p className="text-[11px] text-white/80 mt-1.5 max-w-[240px] leading-relaxed">
            Orlando Vacation Rentals at Vista Cay Resort
          </p>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-2 pb-safe">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/25 border-t-vc-orange" />
          <span className="text-[10px] text-white/70 tracking-wide">
            Preparing your stay...
          </span>
        </div>
      </div>
    </AuthLayout>
  );
}
