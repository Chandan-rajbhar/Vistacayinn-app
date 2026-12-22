import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, LayoutGrid, List, Building2 } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import PropertyCard from '../components/properties/PropertyCard';
import PropertyFilters from '../components/properties/PropertyFilters';
import {
  SkeletonPropertyCard,
  SkeletonExploreControls,
} from '../components/common/Skeleton';
import EmptyState from '../components/common/EmptyState';
import Select from '../components/common/Select';
import { useProperties } from '../hooks/useProperties';

const DEFAULT_FILTERS = {
  query: '',
  checkIn: '',
  checkOut: '',
  guests: '',
  bedrooms: '',
  bathrooms: '',
  maxPrice: '',
  onlyAvailable: false,
  sortBy: 'popularity',
};

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  const initial = {
    ...DEFAULT_FILTERS,
    checkIn: searchParams.get('checkIn') || '',
    checkOut: searchParams.get('checkOut') || '',
    guests: searchParams.get('guests') || '',
  };

  const { properties, loading, error, filters, setFilters, refetch } = useProperties(initial);

  useEffect(() => {
    const checkIn = searchParams.get('checkIn') || '';
    const checkOut = searchParams.get('checkOut') || '';
    const guests = searchParams.get('guests') || '';
    if (checkIn || checkOut || guests) {
      setFilters((prev) => ({ ...prev, checkIn, checkOut, guests }));
    }
  }, [searchParams, setFilters]);

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    setSearchParams({});
  };

  const activeFilterCount = [
    filters.checkIn,
    filters.guests,
    filters.bedrooms,
    filters.bathrooms,
    filters.maxPrice,
    filters.onlyAvailable,
  ].filter(Boolean).length;

  return (
    <MainLayout headerTitle="Explore Properties">
      <div className="p-4 space-y-4">
        {/* Search & Controls */}
        {loading && properties.length === 0 && !filters.query ? (
          <SkeletonExploreControls />
        ) : (
          <>
            <div className="space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-vc-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search unit number or condo name..."
                  value={filters.query || ''}
                  onChange={(e) => setFilters({ ...filters, query: e.target.value })}
                  className="w-full rounded-xl bg-white border border-black/10 pl-10 pr-4 py-2.5 text-sm text-vc-primary placeholder:text-vc-muted focus:outline-none focus:border-vc-primary"
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowFilters((s) => !s)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                      showFilters || activeFilterCount > 0
                        ? 'bg-vc-orange/10 border-vc-orange text-vc-orange'
                        : 'bg-white border-black/10 text-vc-primary'
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
                  </button>

                  <Select
                    value={filters.sortBy || 'popularity'}
                    onChange={(val) => setFilters({ ...filters, sortBy: val })}
                    ariaLabel="Sort properties"
                    triggerClassName="bg-white py-2 px-3"
                    options={[
                      { value: 'popularity', label: 'Popular' },
                      { value: 'price_asc', label: 'Price: Low to High' },
                      { value: 'price_desc', label: 'Price: High to Low' },
                    ]}
                  />
                </div>

                <div className="flex items-center bg-white border border-black/10 rounded-xl p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    className={`p-1.5 rounded-lg ${
                      viewMode === 'grid' ? 'bg-vc-subtle text-vc-primary' : 'text-vc-muted'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    className={`p-1.5 rounded-lg ${
                      viewMode === 'list' ? 'bg-vc-subtle text-vc-primary' : 'text-vc-muted'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {showFilters && (
              <PropertyFilters
                filters={filters}
                onChange={setFilters}
                onReset={handleReset}
                onClose={() => setShowFilters(false)}
              />
            )}

            {/* Result Count */}
            <div className="flex items-center justify-between text-xs text-vc-secondary">
              <span>
                {loading
                  ? 'Searching properties...'
                  : `${properties.length} ${properties.length === 1 ? 'property' : 'properties'} available`}
              </span>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-vc-orange font-medium hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          </>
        )}

        {/* Results */}
        {error ? (
          <EmptyState
            icon={Building2}
            title="Could not load properties"
            description={error}
            actionLabel="Try again"
            onAction={refetch}
          />
        ) : loading ? (
          <div className={viewMode === 'list' ? 'space-y-3' : 'space-y-4'}>
            <SkeletonPropertyCard layout={viewMode} />
            <SkeletonPropertyCard layout={viewMode} />
            <SkeletonPropertyCard layout={viewMode} />
          </div>
        ) : properties.length === 0 ? (
          <EmptyState
            icon={Building2}
            title="No matching condos found"
            description="Try adjusting your guest count, bedrooms, or date selection."
            actionLabel="Reset filters"
            onAction={handleReset}
          />
        ) : (
          <div className={viewMode === 'list' ? 'space-y-3' : 'space-y-4'}>
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} layout={viewMode} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
