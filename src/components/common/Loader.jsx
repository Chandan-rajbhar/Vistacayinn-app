import React from 'react';

export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3">
      <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-vc-subtle border-t-vc-orange" />
      <p className="text-xs font-medium text-vc-secondary">{label}</p>
    </div>
  );
}
