import React from 'react';
import { Check } from 'lucide-react';

const STEPS = ['Stay', 'Guests', 'Review', 'Payment'];

export default function BookingSteps({ currentStep }) {
  return (
    <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-black/5 px-3.5 py-2">
      <div className="flex items-center justify-between">
        {STEPS.map((label, index) => {
          const stepNum = index + 1;
          const isDone = stepNum < currentStep;
          const isActive = stepNum === currentStep;
          return (
            <React.Fragment key={label}>
              <div className="flex items-center gap-1.5 shrink-0">
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold transition-all ${
                    isDone
                      ? 'bg-vc-success text-white'
                      : isActive
                        ? 'bg-vc-orange text-white ring-4 ring-vc-orange/15'
                        : 'bg-vc-subtle text-vc-muted'
                  }`}
                >
                  {isDone ? <Check className="w-3 h-3 stroke-[2.5]" /> : stepNum}
                </span>
                <span
                  className={`text-[11px] transition-colors ${
                    isActive
                      ? 'font-semibold text-vc-primary'
                      : isDone
                        ? 'font-medium text-vc-secondary'
                        : 'font-medium text-vc-muted'
                  }`}
                >
                  {label}
                </span>
              </div>
              {index < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-[1.5px] mx-1.5 rounded-full transition-colors ${
                    isDone ? 'bg-vc-success/50' : 'bg-black/10'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
