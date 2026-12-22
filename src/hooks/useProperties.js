import { useState, useEffect, useCallback } from 'react';
import { fetchProperties } from '../services/propertyService';

export function useProperties(initialFilters = {}) {
  const [filters, setFilters] = useState(initialFilters);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async (activeFilters) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchProperties(activeFilters);
      setProperties(data);
    } catch (err) {
      setError(err.message || 'Unable to load properties.');
    } finally {
      setLoading(false);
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
    refetch: () => load(filters),
  };
}
