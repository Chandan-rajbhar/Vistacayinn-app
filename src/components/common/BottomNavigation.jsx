import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
} from 'framer-motion';
import { Home, Search, CalendarCheck, Heart, User } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/explore', label: 'Explore', icon: Search },
  { to: '/bookings', label: 'Bookings', icon: CalendarCheck },
  { to: '/favorites', label: 'Favorites', icon: Heart },
  { to: '/profile', label: 'Profile', icon: User },
];

const NOTCH_MAX_DEPTH = 30;

// Persist last active tab across page remounts (since each page renders its own MainLayout)
let persistedActiveIndex = null;

export default function BottomNavigation() {
  const { pathname } = useLocation();
  const activeIndex = NAV_ITEMS.findIndex((item) => pathname.startsWith(item.to));

  const startIndex =
    persistedActiveIndex !== null && persistedActiveIndex >= 0
      ? persistedActiveIndex
      : activeIndex;
  const startX = startIndex >= 0 ? (startIndex + 0.5) * 100 : 50;

  const orbX = useMotionValue(startX);
  const orbY = useMotionValue(0);
  const orbScale = useMotionValue(1);
  const notchX = useMotionValue(startX);
  const notchDepth = useMotionValue(startIndex >= 0 ? NOTCH_MAX_DEPTH : 0);

  const [displayIconIndex, setDisplayIconIndex] = useState(
    startIndex >= 0 ? startIndex : 0
  );

  const orbLeft = useTransform(orbX, (x) => `${(x / 500) * 100}%`);
  const notchPath = useTransform(
    [notchX, notchDepth],
    ([cx, d]) =>
      `M 0,0 L ${cx - 56},0 C ${cx - 30},0 ${cx - 27},${d} ${cx},${d} C ${cx + 27},${d} ${cx + 30},0 ${cx + 56},0 L 500,0 L 500,64 L 0,64 Z`
  );

  const prevIndexRef = useRef(startIndex);

  useEffect(() => {
    const fromIndex = prevIndexRef.current;
    const toIndex = activeIndex;

    if (toIndex < 0) {
      prevIndexRef.current = toIndex;
      persistedActiveIndex = toIndex;
      animate(notchDepth, 0, { duration: 0.2, ease: 'easeOut' });
      return;
    }

    const nextX = (toIndex + 0.5) * 100;

    if (fromIndex < 0 || fromIndex === toIndex) {
      prevIndexRef.current = toIndex;
      persistedActiveIndex = toIndex;
      orbX.set(nextX);
      orbY.set(0);
      orbScale.set(1);
      notchX.set(nextX);
      notchDepth.set(NOTCH_MAX_DEPTH);
      setDisplayIconIndex(toIndex);
      return;
    }

    prevIndexRef.current = toIndex;
    persistedActiveIndex = toIndex;

    const iconTimer = setTimeout(() => {
      setDisplayIconIndex(toIndex);
    }, 150);

    // 1. Orb glides horizontally with smooth cubic easing
    const xCtrl = animate(orbX, nextX, {
      duration: 0.44,
      ease: [0.42, 0, 0.2, 1],
    });

    // 2. Orb arcs upward parabolically & settles softly
    const yCtrl = animate(orbY, [0, -24, 2, 0], {
      duration: 0.46,
      times: [0, 0.48, 0.84, 1],
      ease: 'easeInOut',
    });

    // 3. Orb shrinks slightly mid-flight & pops on landing
    const scaleCtrl = animate(orbScale, [1, 0.82, 1.06, 1], {
      duration: 0.46,
      times: [0, 0.48, 0.84, 1],
      ease: 'easeInOut',
    });

    // 4. Liquid notch flattens, moves to target tab, then dips with spring-like settle
    const notchCtrl = animate(notchDepth, 0, {
      duration: 0.14,
      ease: 'easeIn',
      onComplete: () => {
        notchX.set(nextX);
        animate(notchDepth, NOTCH_MAX_DEPTH, {
          type: 'spring',
          stiffness: 380,
          damping: 22,
        });
      },
    });

    return () => {
      clearTimeout(iconTimer);
      xCtrl.stop();
      yCtrl.stop();
      scaleCtrl.stop();
      notchCtrl.stop();
    };
  }, [activeIndex, orbX, orbY, orbScale, notchX, notchDepth]);

  const ActiveIcon = NAV_ITEMS[displayIconIndex]?.icon || Home;

  return (
    <nav
      aria-label="Primary bottom navigation"
      className="relative shrink-0 z-30 w-full select-none overflow-visible"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Floating 3D Gradient Orb */}
      {activeIndex >= 0 && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[21px] z-20 flex items-center justify-center w-[46px] h-[46px] rounded-full ring-4 ring-vc-orange/15 will-change-transform"
          style={{
            left: orbLeft,
            x: '-50%',
            y: orbY,
            scale: orbScale,
            background: 'linear-gradient(135deg, #FF9E38 0%, #E97200 55%, #C45800 100%)',
            boxShadow:
              '0 10px 20px rgba(233, 114, 0, 0.38), inset 0 1.5px 2px rgba(255, 255, 255, 0.42)',
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={displayIconIndex}
              initial={{ opacity: 0, scale: 0.65 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.65 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="flex items-center justify-center"
            >
              <ActiveIcon className="w-[20px] h-[20px] text-white" strokeWidth={2.2} />
            </motion.span>
          </AnimatePresence>
        </motion.div>
      )}

      {/* White Bar with Liquid Concave Notch */}
      <div className="relative w-full h-[58px]">
        <svg
          viewBox="0 0 500 64"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ filter: 'drop-shadow(0 -4px 16px rgba(0, 0, 0, 0.07))' }}
        >
          <motion.path d={notchPath} fill="#FFFFFF" />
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
                className="relative flex flex-col items-center justify-center h-full text-vc-primary/80 hover:text-vc-orange transition-colors"
              >
                <motion.span
                  whileTap={{ scale: 0.86 }}
                  animate={{
                    opacity: isActive ? 0 : 1,
                    scale: isActive ? 0.75 : 1,
                  }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="flex items-center justify-center"
                >
                  <Icon className="w-[20px] h-[20px]" strokeWidth={1.75} />
                </motion.span>
                <motion.span
                  aria-hidden="true"
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scale: isActive ? 1 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className="absolute bottom-1.5 w-1.5 h-1 rounded-full bg-vc-orange"
                />
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
