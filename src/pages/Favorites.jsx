import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import PropertyCard from '../components/properties/PropertyCard';
import EmptyState from '../components/common/EmptyState';
import { FavoritesContext } from '../context/FavoritesContext';
import { PROPERTIES } from '../data/properties';

export default function Favorites() {
  const navigate = useNavigate();
  const { favoriteIds } = useContext(FavoritesContext);

  const savedProperties = PROPERTIES.filter((p) => favoriteIds.includes(p.id));

  return (
    <MainLayout headerTitle="Favorites">
      <div className="p-4 space-y-4">
        {savedProperties.length === 0 ? (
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
              {savedProperties.length} saved {savedProperties.length === 1 ? 'property' : 'properties'}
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
