import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchProperties, getCachedProperties } from '../services/propertyService';

export function useProperties(initialFilters = {}) {
  const [filters, setFilters] = useState(initialFilters);
  const initialCached = getCachedProperties(initialFilters);
  const [properties, setProperties] = useState(() => initialCached || []);
  const [loading, setLoading] = useState(() => !initialCached);
  const [error, setError] = useState('');
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const load = useCallback(async (activeFilters, { force = false } = {}) => {
    const cached = !force ? getCachedProperties(activeFilters) : null;
    if (cached) {
      if (mountedRef.current) {
        setProperties(cached);
        setLoading(false);
        setError('');
      }
      return;
    }

    if (mountedRef.current) {
      setLoading(true);
      setError('');
    }
    try {
      const data = await fetchProperties(activeFilters);
      if (mountedRef.current) {
        setProperties(data);
      }
    } catch (err) {
      if (mountedRef.current) {
        setError(err.message || 'Unable to load properties.');
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    load(filters);
  }, [filters, load]);

  return {
    properties,
    loading,
    error,
    filters,
    setFilters,
    refetch: () => load(filters, { force: true }),
  };
}
