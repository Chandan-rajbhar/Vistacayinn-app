import React from 'react';

export function SkeletonHeader() {
  return (
    <div
      aria-hidden="true"
      className="shrink-0 z-30 flex items-center justify-between px-5 h-14 pt-0.5 bg-white/95 border-b border-black/5"
    >
      <div className="skeleton h-7 w-28 rounded-lg" />
      <div className="flex items-center gap-2">
        <div className="skeleton w-8 h-8 rounded-full" />
        <div className="skeleton w-8 h-8 rounded-full" />
      </div>
    </div>
  );
}

export function SkeletonHero() {
  return (
    <section aria-hidden="true" className="relative h-56 w-full overflow-hidden bg-vc-subtle">
      <div className="skeleton w-full h-full rounded-none" />
      <div className="absolute inset-0 px-5 pt-5 pb-9 flex flex-col justify-end gap-2">
        <div className="skeleton h-5 w-44 rounded-full bg-white/60" />
        <div className="skeleton h-5 w-3/4 rounded-lg bg-white/60" />
        <div className="skeleton h-4 w-1/2 rounded-lg bg-white/50" />
      </div>
    </section>
  );
}

export function SkeletonSearchForm() {
  return (
    <section aria-hidden="true" className="px-4 -mt-5 relative z-10">
      <div className="bg-white rounded-2xl shadow-card border border-black/5 p-3.5 space-y-3">
        <div className="flex items-center gap-2 bg-vc-canvas rounded-xl px-3 py-2.5 border border-black/5">
          <div className="skeleton w-4 h-4 rounded-full shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="skeleton h-2.5 w-16 rounded" />
            <div className="skeleton h-3.5 w-48 rounded" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="bg-vc-canvas rounded-xl px-3 py-2 border border-black/5 space-y-1.5">
            <div className="skeleton h-2.5 w-14 rounded" />
            <div className="skeleton h-4 w-24 rounded" />
          </div>
          <div className="bg-vc-canvas rounded-xl px-3 py-2 border border-black/5 space-y-1.5">
            <div className="skeleton h-2.5 w-16 rounded" />
            <div className="skeleton h-4 w-24 rounded" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex-1 bg-vc-canvas rounded-xl px-3 py-2 border border-black/5 flex items-center justify-between gap-2">
            <div className="skeleton h-3.5 w-14 rounded" />
            <div className="skeleton h-7 w-[104px] rounded-lg" />
          </div>
          <div className="skeleton h-10 w-24 rounded-xl shrink-0" />
        </div>
      </div>
    </section>
  );
}

export function SkeletonPropertyCard({ layout = 'grid', compact = false }) {
  if (layout === 'list') {
    return (
      <div
        aria-hidden="true"
        className="bg-white rounded-2xl overflow-hidden border border-black/5 shadow-card flex gap-3 p-2.5"
      >
        <div className="skeleton w-24 h-24 shrink-0 rounded-xl" />
        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="skeleton h-4 w-20 rounded" />
              <div className="skeleton h-3 w-16 rounded" />
            </div>
            <div className="skeleton h-3 w-3/4 rounded" />
            <div className="skeleton h-2.5 w-24 rounded" />
          </div>
          <div className="flex items-center justify-between gap-2 mt-1.5">
            <div className="skeleton h-4 w-24 rounded" />
            <div className="skeleton h-7 w-20 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="bg-white rounded-2xl overflow-hidden border border-black/5 shadow-card flex flex-col"
    >
      <div className="relative h-36 w-full">
        <div className="skeleton w-full h-full rounded-none" />
        <div className="skeleton absolute top-2.5 left-2.5 h-5 w-16 rounded-full" />
        <div className="skeleton absolute top-2.5 right-2.5 w-7 h-7 rounded-full" />
      </div>

      <div className="p-3 flex-1 flex flex-col justify-between gap-2">
        <div className="space-y-1.5">
          <div className="skeleton h-4 w-3/4 rounded" />
          <div className="skeleton h-3 w-1/2 rounded" />
          <div className="flex items-center gap-2.5 pt-0.5">
            <div className="skeleton h-3 w-10 rounded" />
            <div className="skeleton h-3 w-10 rounded" />
            <div className="skeleton h-3 w-14 rounded" />
          </div>
        </div>

        <div className="pt-2 border-t border-black/5 flex items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="skeleton h-4 w-24 rounded" />
            {!compact && <div className="skeleton h-2.5 w-32 rounded" />}
          </div>
          <div className="skeleton h-8 w-24 rounded-xl shrink-0" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonExploreControls() {
  return (
    <div aria-hidden="true" className="space-y-2.5">
      <div className="skeleton h-10 w-full rounded-xl" />
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="skeleton h-8 w-20 rounded-xl" />
          <div className="skeleton h-8 w-28 rounded-xl" />
        </div>
        <div className="skeleton h-8 w-16 rounded-xl" />
      </div>
      <div className="skeleton h-3.5 w-32 rounded" />
    </div>
  );
}

export function SkeletonPropertyDetails() {
  return (
    <div aria-hidden="true" className="flex-1 flex flex-col justify-between">
      <div className="pb-4">
        <div className="relative h-56 w-full">
          <div className="skeleton w-full h-full rounded-none" />
          <div className="skeleton absolute top-3 left-3 w-9 h-9 rounded-full" />
          <div className="skeleton absolute top-3 right-3 w-9 h-9 rounded-full" />
        </div>

        <div className="px-4 pt-3 space-y-3">
          <div className="bg-white rounded-2xl border border-black/5 p-3.5 shadow-card space-y-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="skeleton h-3.5 w-28 rounded" />
                <div className="skeleton h-5 w-24 rounded-full" />
              </div>
              <div className="skeleton h-5 w-3/4 rounded" />
              <div className="skeleton h-3.5 w-1/2 rounded" />
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="bg-vc-canvas rounded-xl py-2 px-1.5 border border-black/5 flex flex-col items-center gap-1.5"
                >
                  <div className="skeleton w-6 h-6 rounded-full" />
                  <div className="skeleton h-3 w-10 rounded" />
                  <div className="skeleton h-2.5 w-8 rounded" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-1 border border-black/5 shadow-card grid grid-cols-3 gap-1">
            <div className="skeleton h-8 rounded-xl" />
            <div className="skeleton h-8 rounded-xl" />
            <div className="skeleton h-8 rounded-xl" />
          </div>

          <div className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-2 shadow-card">
            <div className="skeleton h-3.5 w-28 rounded" />
            <div className="skeleton h-3 w-full rounded" />
            <div className="skeleton h-3 w-5/6 rounded" />
            <div className="skeleton h-3 w-2/3 rounded" />
          </div>

          <div className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-2 shadow-card">
            <div className="flex items-center justify-between">
              <div className="skeleton h-3.5 w-32 rounded" />
              <div className="skeleton h-6 w-24 rounded-full" />
            </div>
            <div className="skeleton h-3 w-full rounded" />
            <div className="skeleton h-3 w-4/5 rounded" />
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 z-30 bg-white/95 border-t border-black/5 rounded-t-2xl px-4 pt-3 pb-3.5 flex items-center justify-between gap-3">
        <div className="skeleton h-7 w-24 rounded-lg" />
        <div className="skeleton h-11 w-32 rounded-2xl" />
      </div>
    </div>
  );
}

export function SkeletonBookingCard() {
  return (
    <div
      aria-hidden="true"
      className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-3 shadow-card"
    >
      <div className="flex gap-3">
        <div className="skeleton w-20 h-20 rounded-xl shrink-0" />
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="skeleton h-3.5 w-24 rounded" />
            <div className="skeleton h-4 w-16 rounded-full" />
          </div>
          <div className="skeleton h-4 w-4/5 rounded" />
          <div className="skeleton h-3 w-3/5 rounded" />
          <div className="skeleton h-3.5 w-24 rounded" />
        </div>
      </div>
      <div className="flex gap-2 pt-2 border-t border-black/5">
        <div className="skeleton h-8 w-24 rounded-xl" />
        <div className="skeleton h-8 w-20 rounded-xl" />
        <div className="skeleton h-8 w-20 rounded-xl" />
      </div>
    </div>
  );
}

export function SkeletonBookingDetails() {
  return (
    <div aria-hidden="true" className="p-3 space-y-2.5">
      <div className="skeleton h-24 w-full rounded-2xl" />
      <div className="bg-white rounded-2xl border border-black/5 p-3 space-y-2.5 shadow-card">
        <div className="flex items-center justify-between">
          <div className="skeleton h-3.5 w-24 rounded" />
          <div className="flex gap-1.5">
            <div className="skeleton h-5 w-16 rounded-full" />
            <div className="skeleton h-5 w-16 rounded-full" />
          </div>
        </div>
        <div className="skeleton h-16 w-full rounded-xl" />
      </div>
      <div className="bg-white rounded-2xl border border-black/5 p-3 space-y-2 shadow-card">
        <div className="skeleton h-3.5 w-28 rounded" />
        <div className="skeleton h-3.5 w-full rounded" />
        <div className="skeleton h-3.5 w-2/3 rounded" />
      </div>
      <div className="bg-white rounded-2xl border border-black/5 p-3 space-y-2 shadow-card">
        <div className="skeleton h-3.5 w-24 rounded" />
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-4 w-full rounded" />
      </div>
    </div>
  );
}

export function SkeletonBookingFlow() {
  return (
    <div aria-hidden="true" className="space-y-2.5">
      <div className="bg-white border-b border-black/5 px-3.5 py-2.5 flex items-center justify-between">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-1.5">
            <div className="skeleton w-5 h-5 rounded-full" />
            <div className="skeleton h-3 w-10 rounded" />
          </div>
        ))}
      </div>
      <div className="p-2.5 space-y-2">
        <div className="bg-white rounded-2xl border border-black/5 p-3 space-y-2.5 shadow-card">
          <div className="flex justify-between">
            <div className="skeleton h-4 w-36 rounded" />
            <div className="skeleton h-3 w-20 rounded" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="skeleton h-10 rounded-xl" />
            <div className="skeleton h-10 rounded-xl" />
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 14 }).map((_, idx) => (
              <div key={idx} className="skeleton h-9 rounded-lg" />
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-black/5 p-3.5 space-y-2 shadow-card">
          <div className="flex gap-2.5 items-center">
            <div className="skeleton w-12 h-12 rounded-xl shrink-0" />
            <div className="flex-1 space-y-1.5">
              <div className="skeleton h-3 w-20 rounded" />
              <div className="skeleton h-3.5 w-40 rounded" />
            </div>
          </div>
          <div className="skeleton h-3 w-full rounded" />
          <div className="skeleton h-4 w-full rounded" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonNotificationCard() {
  return (
    <div
      aria-hidden="true"
      className="w-full p-2.5 rounded-xl border border-black/5 bg-white shadow-card flex items-center gap-2.5"
    >
      <div className="skeleton w-8 h-8 rounded-lg shrink-0" />
      <div className="flex-1 min-w-0 space-y-1.5">
        <div className="skeleton h-3.5 w-2/3 rounded" />
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-2.5 w-24 rounded" />
      </div>
      <div className="skeleton w-4 h-4 rounded shrink-0" />
    </div>
  );
}

export function SkeletonProfile() {
  return (
    <div aria-hidden="true" className="p-4 space-y-4">
      <div className="bg-white rounded-2xl border border-black/5 p-4 shadow-card">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="skeleton w-12 h-12 rounded-full shrink-0" />
            <div className="flex-1 space-y-1.5">
              <div className="skeleton h-4 w-32 rounded" />
              <div className="skeleton h-3 w-44 rounded" />
              <div className="skeleton h-3 w-28 rounded" />
            </div>
          </div>
          <div className="skeleton h-8 w-16 rounded-xl shrink-0" />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-black/5 divide-y divide-black/5 shadow-card overflow-hidden">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="flex items-center justify-between px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="skeleton w-4 h-4 rounded" />
              <div className="skeleton h-4 w-32 rounded" />
            </div>
            <div className="skeleton w-4 h-4 rounded" />
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-black/5 divide-y divide-black/5 shadow-card overflow-hidden">
        {[0, 1].map((idx) => (
          <div key={idx} className="flex items-center justify-between px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="skeleton w-4 h-4 rounded" />
              <div className="skeleton h-4 w-36 rounded" />
            </div>
            <div className="skeleton w-4 h-4 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

export const PropertyCardSkeleton = SkeletonPropertyCard;
export const DetailSkeleton = SkeletonPropertyDetails;
