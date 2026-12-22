import React from 'react';
import { Check } from 'lucide-react';

const STEPS = ['Stay', 'Guests', 'Review', 'Payment'];

export default function BookingSteps({ currentStep }) {
  return (
    <div className="bg-white border-b border-black/5 px-4 py-3">
      <div className="flex items-center justify-between">
        {STEPS.map((label, index) => {
          const stepNum = index + 1;
          const isDone = stepNum < currentStep;
          const isActive = stepNum === currentStep;
          return (
            <React.Fragment key={label}>
              <div className="flex items-center gap-1.5">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold transition-colors ${isDone
                    ? 'bg-vc-success text-white'
                    : isActive
                      ? 'bg-vc-orange text-white'
                      : 'bg-vc-subtle text-vc-secondary'
                    }`}
                >
                  {isDone ? <Check className="w-3.5 h-3.5" /> : stepNum}
                </span>
                <span
                  className={`text-xs font-medium ${isActive ? 'text-vc-primary' : 'text-vc-secondary'
                    }`}
                >
                  {label}
                </span>
              </div>
              {index < STEPS.length - 1 && (
                <div className="flex-1 h-[1px] bg-black/10 mx-2" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
