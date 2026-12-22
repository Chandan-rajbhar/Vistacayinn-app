import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, BedDouble, Bath, Users, MapPin, Images } from 'lucide-react';
import { FavoritesContext } from '../../context/FavoritesContext';
import { formatCurrency } from '../../utils/priceCalculator';
import { formatDateShort } from '../../utils/dateHelpers';
import Button from '../common/Button';
import ImageGalleryModal from './ImageGalleryModal';

export default function PropertyCard({ property, compact = false, layout = 'grid' }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useContext(FavoritesContext);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const fav = isFavorite(property.id);

  const openDetails = () => navigate(`/property/${property.id}`);
  const openGallery = (e) => {
    e.stopPropagation();
    setGalleryOpen(true);
  };

  if (layout === 'list') {
    return (
      <div className="bg-white rounded-2xl overflow-hidden border border-black/5 shadow-card flex gap-3 p-2.5">
        <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-vc-subtle" onClick={openDetails}>
          <img
            src={property.images[0]}
            alt={`Unit ${property.unit}`}
            className="w-full h-full object-cover cursor-pointer"
            loading="lazy"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(property.id);
            }}
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
            className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white/95 flex items-center justify-center shadow-sm"
          >
            <Heart
              className={`w-3 h-3 ${fav ? 'fill-vc-orange text-vc-orange' : 'text-vc-primary'}`}
            />
          </button>
          {property.images?.length > 0 && (
            <button
              type="button"
              onClick={openGallery}
              aria-label="View property photos"
              className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center shadow-sm"
            >
              <Images className="w-3 h-3" />
            </button>
          )}
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3
                onClick={openDetails}
                className="text-sm font-semibold text-vc-primary truncate cursor-pointer"
              >
                Unit {property.unit}
              </h3>
              <span className="text-[11px] font-medium text-vc-secondary shrink-0">
                {property.bedrooms} bd • {property.bathrooms} ba
              </span>
            </div>
            <p className="text-[11px] text-vc-secondary truncate">{property.title}</p>
            <div className="flex items-center gap-1 text-[10px] text-vc-tertiary mt-0.5">
              <Users className="w-3 h-3" />
              <span>Up to {property.maxGuests} guests</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 mt-1.5">
            <div>
              <span className="text-sm font-semibold text-vc-primary">
                {formatCurrency(property.sampleTotalWithTaxesAndFees)}
              </span>
              <span className="text-[10px] text-vc-secondary"> / {property.sampleNights} nights</span>
            </div>
            <Button size="sm" onClick={openDetails} className="px-2.5 py-1 text-[11px]">
              View Details
            </Button>
          </div>
        </div>

        <ImageGalleryModal
          isOpen={galleryOpen}
          onClose={() => setGalleryOpen(false)}
          images={property.images}
          title={`Unit ${property.unit} — ${property.title}`}
        />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-black/5 shadow-card flex flex-col">
      <div className="relative h-36 w-full bg-vc-subtle cursor-pointer" onClick={openDetails}>
        <img
          src={property.images[0]}
          alt={`Vista Cay Inn ${property.unit}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
        <span className="absolute top-2.5 left-2.5 bg-white/95 text-vc-primary text-[10px] font-medium px-2 py-0.5 rounded-full">
          Unit {property.unit}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(property.id);
          }}
          aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/95 flex items-center justify-center shadow-sm active:scale-95 transition-transform"
        >
          <Heart
            className={`w-3.5 h-3.5 ${fav ? 'fill-vc-orange text-vc-orange' : 'text-vc-primary'}`}
          />
        </button>
        {property.images?.length > 0 && (
          <button
            type="button"
            onClick={openGallery}
            aria-label="View property photos"
            className="absolute bottom-2.5 right-2.5 px-2 py-1 rounded-full bg-black/60 hover:bg-black/80 text-white text-[10px] font-medium backdrop-blur-sm flex items-center gap-1 shadow-sm active:scale-95 transition"
          >
            <Images className="w-3 h-3" />
            <span>{property.images.length}</span>
          </button>
        )}
      </div>

      <div className="p-3 flex-1 flex flex-col justify-between gap-2">
        <div>
          <h3
            onClick={openDetails}
            className="text-sm font-semibold text-vc-primary truncate cursor-pointer"
          >
            {property.unit} — {property.title}
          </h3>
          <p className="flex items-center gap-1 text-[11px] text-vc-secondary mt-0.5">
            <MapPin className="w-3 h-3 text-vc-orange shrink-0" />
            <span>{property.location}</span>
          </p>

          <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-vc-secondary mt-1.5">
            <span className="inline-flex items-center gap-1">
              <BedDouble className="w-3 h-3 text-vc-tertiary" />
              {property.bedrooms} bd
            </span>
            <span className="inline-flex items-center gap-1">
              <Bath className="w-3 h-3 text-vc-tertiary" />
              {property.bathrooms} ba
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="w-3 h-3 text-vc-tertiary" />
              {property.maxGuests} guests
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-black/5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-vc-primary leading-tight">
              {formatCurrency(property.sampleTotalWithTaxesAndFees)}{' '}
              <span className="text-[11px] font-normal text-vc-secondary">
                / {property.sampleNights} nights
              </span>
            </p>
            {!compact && property.sampleCheckIn && (
              <p className="text-[10px] text-vc-tertiary truncate mt-0.5">
                {formatDateShort(property.sampleCheckIn)} – {formatDateShort(property.sampleCheckOut)} •{' '}
                {formatCurrency(property.baseNightPrice)}/nt
              </p>
            )}
          </div>
          <Button size="sm" onClick={openDetails} className="px-3 py-1.5 text-xs shrink-0">
            View Details
          </Button>
        </div>
      </div>

      <ImageGalleryModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        images={property.images}
        title={`Unit ${property.unit} — ${property.title}`}
      />
    </div>
  );
}
