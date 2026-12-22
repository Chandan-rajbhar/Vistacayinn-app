import React from 'react';
import { isDateInBlockedRange } from '../../utils/dateHelpers';
import DatePicker from '../common/DatePicker';

export default function AvailabilityCalendar({
  property,
  checkIn,
  checkOut,
  onChangeDates,
}) {
  const blockedRanges = property?.blockedRanges || [];

  // Build 14-day quick availability strip starting from property sampleCheckIn or Jan 1, 2027
  const startBase = '2027-01-01';
  const days = Array.from({ length: 14 }, (_, idx) => {
    const d = new Date(startBase + 'T00:00:00');
    d.setDate(d.getDate() + idx);
    const iso = d.toISOString().slice(0, 10);
    return {
      iso,
      dayNum: d.getDate(),
      label: d.toLocaleDateString('en-US', { weekday: 'short' }),
      blocked: isDateInBlockedRange(iso, blockedRanges),
    };
  });

  const handleDayClick = (day) => {
    if (!checkIn || (checkIn && checkOut)) {
      onChangeDates(day.iso, '');
    } else if (day.iso > checkIn) {
      onChangeDates(checkIn, day.iso);
    } else {
      onChangeDates(day.iso, '');
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-[10px] font-medium text-vc-secondary mb-1">
            Check-in
          </label>
          <DatePicker
            value={checkIn}
            onChange={(val) => onChangeDates(val, checkOut)}
            ariaLabel="Check-in date"
            align="left"
            triggerClassName="py-2 text-xs"
          />
        </div>
        <div>
          <label className="block text-[10px] font-medium text-vc-secondary mb-1">
            Check-out
          </label>
          <DatePicker
            value={checkOut}
            minDate={checkIn || undefined}
            onChange={(val) => onChangeDates(checkIn, val)}
            ariaLabel="Check-out date"
            align="right"
            triggerClassName="py-2 text-xs"
          />
        </div>
      </div>

      <div>
        <p className="text-[10px] font-medium text-vc-secondary mb-1.5">
          January 2027 Quick Availability (tap to select)
        </p>
        <div className="grid grid-cols-7 gap-1">
          {days.map((d) => {
            const isSelected = d.iso === checkIn || d.iso === checkOut;
            const inRange = checkIn && checkOut && d.iso > checkIn && d.iso < checkOut;
            return (
              <button
                key={d.iso}
                type="button"
                onClick={() => handleDayClick(d)}
                className={`py-1 rounded-lg text-center border transition-colors ${isSelected
                  ? 'bg-vc-orange text-white border-vc-orange font-semibold shadow-xs'
                  : inRange
                    ? 'bg-vc-orange/15 text-vc-primary border-vc-orange/30'
                    : 'bg-white text-vc-primary border-black/10 hover:border-vc-orange'
                  }`}
              >
                <span className="block text-[8px] leading-tight uppercase opacity-75">{d.label}</span>
                <span className="block text-[11px] font-medium leading-tight">{d.dayNum}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
