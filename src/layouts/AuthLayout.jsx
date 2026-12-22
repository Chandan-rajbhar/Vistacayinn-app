import React from 'react';
import { useLocation } from 'react-router-dom';

export default function AuthLayout({ children }) {
  const { pathname } = useLocation();

  return (
    <div className="min-h-dvh w-full bg-white md:bg-[#E8F0FE] md:py-5 md:px-4 md:flex md:items-center md:justify-center">
      <div className="relative w-full md:w-[396px] h-dvh md:h-[calc(100dvh-2.5rem)] md:max-h-[852px]">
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

        <div className="relative flex flex-col w-full h-full bg-white text-vc-primary overflow-hidden md:rounded-[2.25rem] md:border-[6px] md:border-[#171717] md:shadow-[0_24px_60px_rgba(23,23,23,0.22)]">
          <div
            key={pathname}
            className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar scroll-smooth flex flex-col animate-screen-in"
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
