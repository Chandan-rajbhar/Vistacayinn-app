import React from 'react';

export function PropertyCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-black/5 shadow-card animate-pulse">
      <div className="h-36 bg-vc-subtle w-full" />
      <div className="p-3 space-y-2">
        <div className="h-4 bg-vc-subtle rounded w-2/3" />
        <div className="h-3 bg-vc-subtle rounded w-1/3" />
        <div className="h-3 bg-vc-subtle rounded w-1/2" />
        <div className="pt-2 flex items-center justify-between">
          <div className="h-4 bg-vc-subtle rounded w-24" />
          <div className="h-8 bg-vc-subtle rounded-xl w-24" />
        </div>
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="animate-pulse space-y-4 p-4">
      <div className="h-64 bg-vc-subtle rounded-2xl w-full" />
      <div className="h-6 bg-vc-subtle rounded w-1/2" />
      <div className="h-4 bg-vc-subtle rounded w-3/4" />
      <div className="h-24 bg-vc-subtle rounded-xl w-full" />
    </div>
  );
}
