import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import PropertyCard from '../components/properties/PropertyCard';
import EmptyState from '../components/common/EmptyState';
import { SkeletonPropertyCard } from '../components/common/Skeleton';
import { FavoritesContext } from '../context/FavoritesContext';
import { useProperties } from '../hooks/useProperties';

export default function Favorites() {
  const navigate = useNavigate();
  const { favoriteIds } = useContext(FavoritesContext);
  const { properties, loading, error, refetch } = useProperties({ sortBy: 'popularity' });

  const savedProperties = properties.filter((p) => favoriteIds.includes(p.id));

  return (
    <MainLayout headerTitle="Favorites">
      <div className="p-4 space-y-4">
        {loading ? (
          <div className="space-y-3">
            <div className="skeleton h-3.5 w-28 rounded" />
            <SkeletonPropertyCard layout="list" />
            <SkeletonPropertyCard layout="list" />
            <SkeletonPropertyCard layout="list" />
          </div>
        ) : error ? (
          <EmptyState
            icon={Heart}
            title="Could not load saved condos"
            description={error}
            actionLabel="Try again"
            onAction={refetch}
          />
        ) : savedProperties.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="No saved condos yet"
            description="Tap the heart icon on any Vista Cay Resort property to save it for later."
            actionLabel="Explore Properties"
            onAction={() => navigate('/explore')}
          />
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-vc-secondary">
              {savedProperties.length} saved{' '}
              {savedProperties.length === 1 ? 'property' : 'properties'}
            </p>
            {savedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} layout="list" />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
