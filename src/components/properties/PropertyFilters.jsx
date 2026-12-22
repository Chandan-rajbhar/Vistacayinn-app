import React from 'react';
import { RotateCcw, Calendar, SlidersHorizontal } from 'lucide-react';
import Button from '../common/Button';
import Select from '../common/Select';
import DatePicker from '../common/DatePicker';

export default function PropertyFilters({ filters, onChange, onReset, onClose }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div className="bg-white rounded-2xl border border-black/5 p-3 space-y-2.5 shadow-card animate-screen-in">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-black/5">
        <div className="flex items-center gap-1.5">
          <span className="w-6 h-6 rounded-lg bg-vc-orange/10 text-vc-orange flex items-center justify-center">
            <SlidersHorizontal className="w-3 h-3" />
          </span>
          <h3 className="text-xs font-semibold text-vc-primary">Filter Condos</h3>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-vc-secondary hover:text-vc-orange bg-vc-canvas px-2 py-0.5 rounded-full border border-black/5 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Grouped Dates */}
      <div className="bg-vc-canvas rounded-xl border border-black/5 grid grid-cols-2 divide-x divide-black/10 px-2.5 py-1.5">
        <div className="pr-2">
          <label className="flex items-center gap-1 text-[9px] font-medium uppercase tracking-wide text-vc-tertiary">
            <Calendar className="w-2.5 h-2.5 text-vc-orange" />
            Check-in
          </label>
          <DatePicker
            value={filters.checkIn || ''}
            onChange={(val) => update('checkIn', val)}
            ariaLabel="Check-in filter"
            align="left"
            hideIcon
            triggerClassName="bg-transparent border-0 px-0 py-0.5 rounded-none hover:bg-transparent focus:ring-0 text-[11px]"
          />
        </div>
        <div className="pl-2">
          <label className="flex items-center gap-1 text-[9px] font-medium uppercase tracking-wide text-vc-tertiary">
            <Calendar className="w-2.5 h-2.5 text-vc-orange" />
            Check-out
          </label>
          <DatePicker
            value={filters.checkOut || ''}
            minDate={filters.checkIn || undefined}
            onChange={(val) => update('checkOut', val)}
            ariaLabel="Check-out filter"
            align="right"
            hideIcon
            triggerClassName="bg-transparent border-0 px-0 py-0.5 rounded-none hover:bg-transparent focus:ring-0 text-[11px]"
          />
        </div>
      </div>

      {/* Dropdowns */}
      <div className="grid grid-cols-3 gap-1.5">
        <div>
          <label className="block text-[9px] font-medium uppercase tracking-wide text-vc-tertiary mb-0.5">
            Guests
          </label>
          <Select
            value={filters.guests || ''}
            onChange={(val) => update('guests', val)}
            ariaLabel="Guests filter"
            triggerClassName="py-1.5 px-2 text-[11px]"
            options={[
              { value: '', label: 'Any' },
              ...[2, 4, 6, 8, 10].map((n) => ({ value: String(n), label: `${n}+ guests` })),
            ]}
          />
        </div>

        <div>
          <label className="block text-[9px] font-medium uppercase tracking-wide text-vc-tertiary mb-0.5">
            Bedrooms
          </label>
          <Select
            value={filters.bedrooms || ''}
            onChange={(val) => update('bedrooms', val)}
            ariaLabel="Bedrooms filter"
            triggerClassName="py-1.5 px-2 text-[11px]"
            options={[
              { value: '', label: 'Any' },
              { value: '2', label: '2+ BR' },
              { value: '3', label: '3+ BR' },
              { value: '4', label: '4 BR' },
            ]}
          />
        </div>

        <div>
          <label className="block text-[9px] font-medium uppercase tracking-wide text-vc-tertiary mb-0.5">
            Bathrooms
          </label>
          <Select
            value={filters.bathrooms || ''}
            onChange={(val) => update('bathrooms', val)}
            ariaLabel="Bathrooms filter"
            align="right"
            triggerClassName="py-1.5 px-2 text-[11px]"
            options={[
              { value: '', label: 'Any' },
              { value: '2', label: '2+ BA' },
            ]}
          />
        </div>
      </div>

      {/* Compact Price Slider */}
      <div className="bg-vc-canvas rounded-xl border border-black/5 px-2.5 py-2 space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-vc-secondary">Max nightly rate</span>
          <span className="text-[11px] font-semibold text-vc-orange bg-white px-2 py-0.5 rounded-full border border-black/5">
            {filters.maxPrice ? `$${filters.maxPrice}/nt` : 'Any price'}
          </span>
        </div>
        <input
          type="range"
          min="120"
          max="350"
          step="10"
          value={filters.maxPrice || 350}
          onChange={(e) =>
            update('maxPrice', Number(e.target.value) >= 350 ? '' : e.target.value)
          }
          className="w-full h-1.5 accent-vc-orange cursor-pointer"
        />
      </div>

      {/* Compact Toggle + Apply */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <button
          type="button"
          role="switch"
          aria-checked={Boolean(filters.onlyAvailable)}
          onClick={() => update('onlyAvailable', !filters.onlyAvailable)}
          className="flex items-center gap-2 text-left"
        >
          <span
            className={`w-8 h-4 rounded-full p-0.5 transition-colors shrink-0 ${
              filters.onlyAvailable ? 'bg-vc-orange' : 'bg-black/20'
            }`}
          >
            <span
              className={`block w-3 h-3 rounded-full bg-white shadow-xs transition-transform ${
                filters.onlyAvailable ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </span>
          <span className="text-[11px] font-medium text-vc-primary">Available only</span>
        </button>

        {onClose && (
          <Button size="sm" onClick={onClose} className="px-4 py-1.5 text-xs shrink-0">
            Apply Filters
          </Button>
        )}
      </div>
    </div>
  );
}
