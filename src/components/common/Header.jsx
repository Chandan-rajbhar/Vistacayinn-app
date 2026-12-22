import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, User, ChevronLeft } from 'lucide-react';
import { BRAND } from '../../data/properties';
import { useAuth } from '../../hooks/useAuth';

export default function Header({ title, showBack = false }) {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  return (
    <header className="shrink-0 z-30 flex items-center justify-between px-5 h-14 pt-0.5 bg-white/95 backdrop-blur-md border-b border-black/5 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
      <div className="flex items-center gap-2 min-w-0">
        {showBack ? (
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="w-8 h-8 -ml-1.5 rounded-full flex items-center justify-center bg-vc-canvas hover:bg-vc-subtle active:scale-95 transition text-vc-primary border border-black/10"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        ) : null}

        {title ? (
          <h1 className="text-base font-medium text-vc-primary truncate">{title}</h1>
        ) : (
          <Link
            to="/home"
            className="flex items-center shrink-0 active:scale-95 transition focus:outline-none"
          >
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-7 w-auto object-contain"
            />
          </Link>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Link
          to="/notifications"
          aria-label="Notifications"
          className="relative flex items-center justify-center w-8 h-8 rounded-full bg-vc-canvas hover:bg-vc-subtle active:scale-95 transition border border-black/10 text-vc-primary"
        >
          <Bell className="w-3.5 h-3.5" />
        </Link>
        <Link
          to={isAuthenticated ? '/profile' : '/login'}
          aria-label="Profile"
          className="flex items-center justify-center w-8 h-8 rounded-full bg-vc-canvas hover:bg-vc-subtle active:scale-95 transition border border-black/10 text-vc-primary overflow-hidden"
        >
          {isAuthenticated && user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.fullName || 'Profile'}
              className="w-full h-full object-cover object-top"
            />
          ) : isAuthenticated && user?.fullName ? (
            <span className="text-xs font-semibold text-vc-orange">
              {user.fullName.charAt(0).toUpperCase()}
            </span>
          ) : (
            <User className="w-3.5 h-3.5" />
          )}
        </Link>
      </div>
    </header>
  );
}
