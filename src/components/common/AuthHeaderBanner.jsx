import React from 'react';
import { ChevronLeft, Palmtree } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function AuthLoginBanner({ backTo = '/home' }) {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-72 shrink-0 overflow-hidden bg-vc-primary">
      <img
        src="/images/auth-login-bg.jpg"
        alt="Vista Cay Resort Twilight Pool"
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-white pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/85 to-transparent pointer-events-none" />

      <button
        type="button"
        onClick={() => navigate(backTo)}
        aria-label="Go back"
        className="absolute top-3.5 left-3.5 w-8 h-8 rounded-full bg-white/95 hover:bg-white flex items-center justify-center text-vc-primary shadow-md active:scale-95 transition z-10"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <div className="absolute inset-x-0 top-9 flex flex-col items-center text-center text-white pointer-events-none px-4">
        <Palmtree className="w-7 h-7 text-[#f6a250] drop-shadow mb-1.5" />
        <span className="text-2xl font-semibold tracking-wider uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
          Vista Cay Inn
        </span>
        <span className="text-[10px] font-medium tracking-[0.24em] uppercase text-white/90 drop-shadow mt-0.5">
          Orlando Vacation Rentals
        </span>
      </div>
    </div>
  );
}

export function AuthTopBanner({
  imageUrl = '/images/auth-signup-bg.jpg',
  alt = 'Vista Cay Resort Condo',
  backTo = '/login',
  heightClass = 'h-36',
}) {
  const navigate = useNavigate();

  return (
    <div className={`relative w-full ${heightClass} shrink-0 overflow-hidden bg-vc-subtle`}>
      <img src={imageUrl} alt={alt} className="w-full h-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/15 pointer-events-none" />

      <button
        type="button"
        onClick={() => navigate(backTo)}
        aria-label="Go back"
        className="absolute top-3.5 left-3.5 w-8 h-8 rounded-full bg-white/95 hover:bg-white flex items-center justify-center text-vc-primary shadow-md active:scale-95 transition z-10"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Orange accent + white wave cutout */}
      <svg
        viewBox="0 0 400 34"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full h-7 pointer-events-none"
      >
        <path d="M0,18 C110,-2 290,32 400,10 L400,34 L0,34 Z" fill="#e97200" opacity="0.45" />
        <path d="M0,22 C110,2 290,34 400,14 L400,34 L0,34 Z" fill="#ffffff" />
      </svg>
    </div>
  );
}

export function AuthBottomWave({ variant = 'login' }) {
  return (
    <div className="relative w-full pt-4 shrink-0 pointer-events-none select-none overflow-hidden">
      <svg
        viewBox="0 0 400 72"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="w-full h-20 block"
      >
        {/* Warm orange-gold accent ridge */}
        <path d="M0,18 C120,-4 260,34 400,10 L400,72 L0,72 Z" fill="#e97200" opacity="0.8" />
        {/* Dark Vista Cay footer wave */}
        <path d="M0,23 C120,2 260,38 400,14 L400,72 L0,72 Z" fill="#202020" />
      </svg>
      <div className="absolute inset-x-0 bottom-3.5 flex flex-col items-center justify-center gap-1 px-4 text-white">
        {variant === 'login' ? (
          <>
            <Palmtree className="w-4 h-4 text-[#f6a250]" />
            <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-white/90">
              Stay &nbsp;•&nbsp; Relax &nbsp;•&nbsp; Explore
            </span>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs italic text-white/90">Your Dream Vacation Awaits</span>
            <Palmtree className="w-4 h-4 text-[#f6a250]" />
          </div>
        )}
      </div>
    </div>
  );
}
