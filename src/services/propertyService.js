import { PROPERTIES } from '../data/properties';
import { apiRequest, isLiveBackendConfigured } from './api';
import { hasBlockedOverlap } from '../utils/dateHelpers';

export async function fetchProperties(filters = {}) {
  if (isLiveBackendConfigured()) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') params.set(k, String(v));
    });
    return apiRequest(`/properties?${params.toString()}`);
  }

  await new Promise((r) => setTimeout(r, 180));
  let results = [...PROPERTIES];

  if (filters.query) {
    const q = filters.query.toLowerCase();
    results = results.filter(
      (p) =>
        p.unit.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q)
    );
  }
  if (filters.guests && Number(filters.guests) > 0) {
    results = results.filter((p) => p.maxGuests >= Number(filters.guests));
  }
  if (filters.bedrooms && Number(filters.bedrooms) > 0) {
    results = results.filter((p) => p.bedrooms >= Number(filters.bedrooms));
  }
  if (filters.bathrooms && Number(filters.bathrooms) > 0) {
    results = results.filter((p) => p.bathrooms >= Number(filters.bathrooms));
  }
  if (filters.maxPrice && Number(filters.maxPrice) > 0) {
    results = results.filter((p) => p.baseNightPrice <= Number(filters.maxPrice));
  }
  if (filters.minPrice && Number(filters.minPrice) > 0) {
    results = results.filter((p) => p.baseNightPrice >= Number(filters.minPrice));
  }
  if (filters.onlyAvailable && filters.checkIn && filters.checkOut) {
    results = results.filter(
      (p) => !hasBlockedOverlap(filters.checkIn, filters.checkOut, p.blockedRanges)
    );
  }

  if (filters.sortBy === 'price_asc') {
    results.sort((a, b) => a.baseNightPrice - b.baseNightPrice);
  } else if (filters.sortBy === 'price_desc') {
    results.sort((a, b) => b.baseNightPrice - a.baseNightPrice);
  } else {
    results.sort((a, b) => b.popularityScore - a.popularityScore);
  }

  return results;
}

export async function fetchPropertyById(id) {
  if (isLiveBackendConfigured()) {
    return apiRequest(`/properties/${id}`);
  }
  await new Promise((r) => setTimeout(r, 150));
  return PROPERTIES.find((p) => p.id === id || p.unit === id || p.slug === id) || null;
}
