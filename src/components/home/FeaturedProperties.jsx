import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2 } from 'lucide-react';
import PropertyCard from '../properties/PropertyCard';
import EmptyState from '../common/EmptyState';
import { SkeletonPropertyCard } from '../common/Skeleton';

export default function FeaturedProperties({
  properties = [],
  loading = false,
  error = '',
  onRetry,
}) {
  return (
    <section className="px-4 py-6 space-y-3.5">
      {loading ? (
        <div aria-hidden="true" className="flex items-center justify-between">
          <div className="space-y-1.5">
            <div className="skeleton h-5 w-48 rounded" />
            <div className="skeleton h-3 w-52 rounded" />
          </div>
          <div className="skeleton h-4 w-14 rounded" />
        </div>
      ) : (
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
      )}

      {loading ? (
        <div className="space-y-4">
          <SkeletonPropertyCard compact />
          <SkeletonPropertyCard compact />
        </div>
      ) : error ? (
        <EmptyState
          icon={Building2}
          title="Could not load properties"
          description={error}
          actionLabel={onRetry ? 'Try again' : undefined}
          onAction={onRetry}
        />
      ) : properties.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No condos available"
          description="Check back soon for upcoming availability at Vista Cay Resort."
        />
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
