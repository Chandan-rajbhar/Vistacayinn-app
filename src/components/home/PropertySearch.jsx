import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users, Search } from 'lucide-react';
import Button from '../common/Button';
import Select from '../common/Select';
import DatePicker from '../common/DatePicker';

export default function PropertySearch() {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState('2027-01-11');
  const [checkOut, setCheckOut] = useState('2027-01-14');
  const [guests, setGuests] = useState('4');

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', guests);
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <section className="px-4 -mt-5 relative z-10">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-card border border-black/5 p-3.5 space-y-3"
      >
        <div className="flex items-center gap-2 bg-vc-canvas rounded-xl px-3 py-2.5 border border-black/5">
          <MapPin className="w-4 h-4 text-vc-orange shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-medium uppercase tracking-wide text-vc-tertiary">
              Destination
            </p>
            <p className="text-xs font-medium text-vc-primary">Orlando, Florida (Vista Cay Resort)</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="bg-vc-canvas rounded-xl px-3 py-2 border border-black/5">
            <label className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide text-vc-tertiary mb-0.5">
              <Calendar className="w-3 h-3" /> Check-in
            </label>
            <DatePicker
              value={checkIn}
              onChange={(val) => {
                setCheckIn(val);
                if (checkOut && val && checkOut < val) {
                  setCheckOut('');
                }
              }}
              ariaLabel="Check-in date"
              align="left"
              triggerClassName="bg-transparent border-0 px-0 py-0.5 rounded-none hover:bg-transparent focus:ring-0"
            />
          </div>

          <div className="bg-vc-canvas rounded-xl px-3 py-2 border border-black/5">
            <label className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide text-vc-tertiary mb-0.5">
              <Calendar className="w-3 h-3" /> Check-out
            </label>
            <DatePicker
              value={checkOut}
              minDate={checkIn || undefined}
              onChange={setCheckOut}
              ariaLabel="Check-out date"
              align="right"
              triggerClassName="bg-transparent border-0 px-0 py-0.5 rounded-none hover:bg-transparent focus:ring-0"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex-1 bg-vc-canvas rounded-xl px-3 py-1.5 border border-black/5 flex items-center justify-between gap-2">
            <label className="flex items-center gap-1.5 text-xs font-medium text-vc-secondary shrink-0">
              <Users className="w-3.5 h-3.5 text-vc-tertiary" />
              Guests
            </label>
            <Select
              value={guests}
              onChange={setGuests}
              ariaLabel="Number of guests"
              align="right"
              className="min-w-[104px]"
              triggerClassName="bg-white border-black/5 py-1.5 px-2.5"
              options={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
                value: String(n),
                label: `${n} ${n === 1 ? 'guest' : 'guests'}`,
              }))}
            />
          </div>
          <Button type="submit" size="md" className="px-5">
            <Search className="w-4 h-4" />
            Search
          </Button>
        </div>
      </form>
    </section>
  );
}
