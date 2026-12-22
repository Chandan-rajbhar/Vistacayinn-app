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
      <div className="relative flex-1 flex flex-col items-center justify-between py-14 px-6 text-white overflow-hidden">
        <img
          src={BRAND.splashImage}
          alt="Vista Cay Resort Orlando"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/75" />

        <div className="relative z-10 w-full flex flex-col items-center text-center mt-10 animate-splash-in">
          <div className="bg-white/95 rounded-2xl px-5 py-3 shadow-card mb-6">
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-9 w-auto object-contain"
            />
          </div>
          <h1 className="text-2xl font-medium leading-snug max-w-[280px]">
            {BRAND.tagline}
          </h1>
          <p className="text-xs text-white/85 mt-2 max-w-[260px]">
            Orlando Vacation Rentals at Vista Cay Resort
          </p>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-3 pb-safe">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-white/30 border-t-vc-orange" />
          <button
            type="button"
            onClick={finishSplash}
            className="text-xs text-white/80 hover:text-white underline underline-offset-4"
          >
            Continue to app
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}
