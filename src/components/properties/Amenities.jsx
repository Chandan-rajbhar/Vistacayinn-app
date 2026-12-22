import React from 'react';
import {
  Waves,
  Sparkles,
  Dumbbell,
  Building2,
  Wifi,
  Wind,
  Car,
  ArrowUpDown,
  UtensilsCrossed,
  Coffee,
  Shirt,
  Tv,
  Sun,
} from 'lucide-react';
import { AMENITIES } from '../../data/amenities';

const ICONS = {
  Waves,
  Sparkles,
  Dumbbell,
  Building2,
  Wifi,
  Wind,
  Car,
  ArrowUpDown,
  UtensilsCrossed,
  Coffee,
  Shirt,
  Tv,
  Sun,
};

export default function Amenities({ limit }) {
  const list = limit ? AMENITIES.slice(0, limit) : AMENITIES;

  return (
    <div className="grid grid-cols-2 gap-2.5">
      {list.map((item) => {
        const Icon = ICONS[item.icon] || Sparkles;
        return (
          <div
            key={item.id}
            className="flex items-center gap-2.5 bg-vc-canvas rounded-xl px-3 py-2.5 border border-black/5"
          >
            <Icon className="w-4 h-4 text-vc-orange shrink-0" />
            <span className="text-xs font-medium text-vc-primary truncate">{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}
