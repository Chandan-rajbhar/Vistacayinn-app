import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, CalendarCheck, Heart, User } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/explore', label: 'Explore', icon: Search },
  { to: '/bookings', label: 'Bookings', icon: CalendarCheck },
  { to: '/favorites', label: 'Favorites', icon: Heart },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function BottomNavigation() {
  return (
    <nav
      aria-label="Primary bottom navigation"
      style={{ paddingBottom: 'calc(15px + env(safe-area-inset-bottom, 0px))' }}
      className="shrink-0 z-30 px-4 pt-1.5 bg-gradient-to-t from-vc-canvas via-vc-canvas/95 to-transparent"
    >
      <div className="grid grid-cols-5 items-center gap-1 max-w-md mx-auto bg-white/95 backdrop-blur-md rounded-full border border-black/10 shadow-[0_7px_22px_rgba(0,0,0,0.09)] px-3 py-1.5">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 py-1 px-1 rounded-full text-[11px] font-medium transition-all active:scale-90 ${
                isActive ? 'text-vc-orange' : 'text-vc-secondary hover:text-vc-primary'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.2 : 1.8} />
                <span className="leading-tight">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
