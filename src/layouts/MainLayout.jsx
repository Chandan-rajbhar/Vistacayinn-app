import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/common/Header';
import BottomNavigation from '../components/common/BottomNavigation';
import { SkeletonHeader } from '../components/common/Skeleton';

export default function MainLayout({
  children,
  headerTitle,
  showBack = false,
  hideBottomNav = false,
  headerLoading = false,
}) {
  const scrollRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname]);

  return (
    <div className="min-h-dvh w-full bg-vc-canvas md:bg-[#E8F0FE] md:py-5 md:px-4 md:flex md:items-center md:justify-center">
      <div className="relative w-full md:w-[396px] h-dvh md:h-[calc(100dvh-2.5rem)] md:max-h-[852px]">
        {/* Decorative mobile device side buttons on desktop preview */}
        <span
          aria-hidden="true"
          className="hidden md:block absolute -left-[3px] top-24 w-[3px] h-6 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden md:block absolute -left-[3px] top-[8.5rem] w-[3px] h-11 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden md:block absolute -left-[3px] top-48 w-[3px] h-11 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden md:block absolute -right-[3px] top-36 w-[3px] h-16 bg-[#2c3136] rounded-r-sm shadow-xs"
        />

        <div className="relative flex flex-col w-full h-full bg-vc-canvas text-vc-primary overflow-hidden md:rounded-[2.25rem] md:border-[6px] md:border-[#171717] md:shadow-[0_24px_60px_rgba(23,23,23,0.22)]">
          {headerLoading ? <SkeletonHeader /> : <Header title={headerTitle} showBack={showBack} />}

          <main
            ref={scrollRef}
            className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar scroll-smooth"
          >
            <div key={pathname} className="min-h-full flex flex-col animate-screen-in">
              {children}
            </div>
          </main>

          {!hideBottomNav && <BottomNavigation />}
          <div id="app-modal-root" />
        </div>
      </div>
    </div>
  );
}
