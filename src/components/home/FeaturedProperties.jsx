import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PropertyCard from '../properties/PropertyCard';
import { PropertyCardSkeleton } from '../common/Skeleton';

export default function FeaturedProperties({ properties = [], loading = false }) {
  return (
    <section className="px-4 py-6 space-y-3.5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium text-vc-primary">Orlando Vacation Rentals</h2>
          <p className="text-xs text-vc-secondary">Spacious condos inside Vista Cay Resort</p>
        </div>
        <Link
          to="/explore"
          className="inline-flex items-center gap-1 text-xs font-medium text-vc-orange hover:text-vc-orange-hover shrink-0"
        >
          See all <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          <PropertyCardSkeleton />
          <PropertyCardSkeleton />
        </div>
      ) : (
        <div className="space-y-4">
          {properties.slice(0, 4).map((property) => (
            <PropertyCard key={property.id} property={property} compact />
          ))}
        </div>
      )}
    </section>
  );
}
