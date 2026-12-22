import { PROPERTIES } from '../data/properties';
import { apiRequest, isLiveBackendConfigured } from './api';
import { hasBlockedOverlap } from '../utils/dateHelpers';

const listCache = new Map();
const detailCache = new Map();

function getFilterKey(filters = {}) {
  const entries = Object.entries(filters)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .sort(([a], [b]) => a.localeCompare(b));
  return JSON.stringify(entries);
}

export function getCachedProperties(filters = {}) {
  return listCache.get(getFilterKey(filters)) || null;
}

export function getCachedPropertyById(id) {
  return detailCache.get(String(id)) || null;
}

export async function fetchProperties(filters = {}) {
  const key = getFilterKey(filters);
  if (isLiveBackendConfigured()) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') params.set(k, String(v));
    });
    const data = await apiRequest(`/properties?${params.toString()}`);
    listCache.set(key, data);
    data.forEach((p) => {
      if (p?.id) detailCache.set(String(p.id), p);
    });
    return data;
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

  listCache.set(key, results);
  results.forEach((p) => {
    if (p?.id) detailCache.set(String(p.id), p);
  });
  return results;
}

export async function fetchPropertyById(id) {
  if (isLiveBackendConfigured()) {
    const data = await apiRequest(`/properties/${id}`);
    if (data) detailCache.set(String(id), data);
    return data;
  }
  await new Promise((r) => setTimeout(r, 150));
  const found = PROPERTIES.find((p) => p.id === id || p.unit === id || p.slug === id) || null;
  if (found) detailCache.set(String(id), found);
  return found;
}
