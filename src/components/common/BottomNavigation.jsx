import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Search, CalendarCheck, Heart, User } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/explore', label: 'Explore', icon: Search },
  { to: '/bookings', label: 'Bookings', icon: CalendarCheck },
  { to: '/favorites', label: 'Favorites', icon: Heart },
  { to: '/profile', label: 'Profile', icon: User },
];

const NOTCH_DEPTH = 30;

export default function BottomNavigation() {
  const { pathname } = useLocation();
  const activeIndex = NAV_ITEMS.findIndex((item) => pathname.startsWith(item.to));
  const hasActiveTab = activeIndex >= 0;

  const cx = hasActiveTab ? (activeIndex + 0.5) * 100 : 0;
  const notchPath = hasActiveTab
    ? `M 0,0 L ${cx - 56},0 C ${cx - 30},0 ${cx - 27},${NOTCH_DEPTH} ${cx},${NOTCH_DEPTH} C ${cx + 27},${NOTCH_DEPTH} ${cx + 30},0 ${cx + 56},0 L 500,0 L 500,64 L 0,64 Z`
    : 'M 0,0 L 500,0 L 500,64 L 0,64 Z';

  const ActiveIcon = hasActiveTab ? NAV_ITEMS[activeIndex].icon : Home;

  return (
    <nav
      aria-label="Primary bottom navigation"
      className="relative shrink-0 z-30 w-full select-none overflow-visible"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Floating 3D Gradient Orb */}
      {hasActiveTab && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[21px] z-20 flex items-center justify-center w-[46px] h-[46px] rounded-full ring-4 ring-vc-orange/15 -translate-x-1/2"
          style={{
            left: `${(activeIndex + 0.5) * 20}%`,
            background: 'linear-gradient(135deg, #FF9E38 0%, #E97200 55%, #C45800 100%)',
            boxShadow:
              '0 10px 20px rgba(233, 114, 0, 0.38), inset 0 1.5px 2px rgba(255, 255, 255, 0.42)',
          }}
        >
          <span className="flex items-center justify-center">
            <ActiveIcon className="w-[20px] h-[20px] text-white" strokeWidth={2.2} />
          </span>
        </div>
      )}

      {/* White Bar with Concave Notch */}
      <div className="relative w-full h-[58px]">
        <svg
          viewBox="0 0 500 64"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ filter: 'drop-shadow(0 -4px 16px rgba(0, 0, 0, 0.07))' }}
        >
          <path d={notchPath} fill="#FFFFFF" />
        </svg>

        {/* 5 Equal Icon-Only Tabs */}
        <div className="relative z-10 grid grid-cols-5 items-center h-full px-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }, index) => {
            const isActive = activeIndex === index;
            return (
              <NavLink
                key={to}
                to={to}
                aria-label={label}
                title={label}
                className="relative flex flex-col items-center justify-center h-full text-vc-primary/80 hover:text-vc-orange"
              >
                {!isActive && (
                  <span className="flex items-center justify-center">
                    <Icon className="w-[20px] h-[20px]" strokeWidth={1.75} />
                  </span>
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1.5 w-1.5 h-1 rounded-full bg-vc-orange"
                  />
                )}
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
