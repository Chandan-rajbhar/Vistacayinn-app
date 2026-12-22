import React, { useState, useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function parseISO(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function toISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDisplay(iso) {
  const d = parseISO(iso);
  if (!d) return '';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function DatePicker({
  value,
  onChange,
  minDate,
  placeholder = 'Pick a date',
  ariaLabel,
  align = 'left',
  className = '',
  triggerClassName = '',
  hideIcon = false,
}) {
  const [open, setOpen] = useState(false);
  const initialDate = parseISO(value) || parseISO(minDate) || new Date(2027, 0, 1);
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const base = parseISO(value) || parseISO(minDate) || new Date(2027, 0, 1);
    setViewYear(base.getFullYear());
    setViewMonth(base.getMonth());
  }, [open, value, minDate]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('touchstart', handleOutside);
      document.addEventListener('keydown', handleKey);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  const cells = [];
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const d = new Date(viewYear, viewMonth - 1, daysInPrevMonth - i);
    cells.push({ date: d, iso: toISO(d), outside: true });
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(viewYear, viewMonth, day);
    cells.push({ date: d, iso: toISO(d), outside: false });
  }
  const remaining = 42 - cells.length;
  for (let day = 1; day <= remaining; day++) {
    const d = new Date(viewYear, viewMonth + 1, day);
    cells.push({ date: d, iso: toISO(d), outside: true });
  }

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const displayText = formatDisplay(value);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-1.5 rounded-xl border border-black/10 bg-vc-canvas hover:bg-vc-subtle/70 px-3 py-2 text-xs font-medium text-vc-primary transition-colors focus:outline-none focus:ring-2 focus:ring-vc-orange/30 ${triggerClassName}`}
      >
        <span className={`truncate ${displayText ? 'text-vc-primary' : 'text-vc-tertiary'}`}>
          {displayText || placeholder}
        </span>
        {!hideIcon && (
          <CalendarIcon className="w-3.5 h-3.5 text-vc-secondary shrink-0" />
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={ariaLabel || 'Choose date'}
          className={`absolute z-50 mt-2 w-[264px] rounded-xl bg-white border border-black/10 shadow-[0_10px_28px_rgba(0,0,0,0.14)] p-3 animate-screen-in ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-2.5">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="Previous month"
              className="w-7 h-7 rounded-lg border border-black/10 flex items-center justify-center text-vc-secondary hover:bg-vc-canvas hover:text-vc-primary transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-semibold text-vc-primary">{monthLabel}</span>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
              className="w-7 h-7 rounded-lg border border-black/10 flex items-center justify-center text-vc-secondary hover:bg-vc-canvas hover:text-vc-primary transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Weekday labels */}
          <div className="grid grid-cols-7 mb-1">
            {WEEKDAYS.map((day) => (
              <span
                key={day}
                className="text-center text-[10px] font-medium text-vc-tertiary py-1"
              >
                {day}
              </span>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-0.5">
            {cells.map(({ date, iso, outside }) => {
              const isSelected = iso === value;
              const isDisabled = Boolean(minDate && iso < minDate);
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => {
                    onChange(iso);
                    setOpen(false);
                  }}
                  className={`h-8 w-full rounded-lg text-xs flex items-center justify-center transition-colors ${
                    isDisabled
                      ? 'text-vc-muted/40 cursor-not-allowed'
                      : isSelected
                      ? 'bg-vc-orange text-white font-semibold shadow-sm'
                      : outside
                      ? 'text-vc-tertiary/60 hover:bg-vc-canvas'
                      : 'text-vc-primary hover:bg-vc-canvas font-medium'
                  }`}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>

          {/* Footer */}
          {value && (
            <div className="mt-2 pt-2 border-t border-black/5 flex items-center justify-end">
              <button
                type="button"
                onClick={() => {
                  onChange('');
                  setOpen(false);
                }}
                className="text-[11px] font-medium text-vc-secondary hover:text-vc-orange px-2 py-0.5 rounded-md transition-colors"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
