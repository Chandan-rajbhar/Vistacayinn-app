import React, { createContext, useState, useEffect, useCallback, useContext } from 'react';
import { AuthContext } from './AuthContext';

export const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const auth = useContext(AuthContext);
  const storageKey = auth?.user?.id ? `vci_favs_${auth.user.id}` : 'vci_favs_guest';

  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      setFavoriteIds(saved);
    } catch {
      setFavoriteIds([]);
    }
  }, [storageKey]);

  const toggleFavorite = useCallback(
    (propertyId) => {
      setFavoriteIds((prev) => {
        const exists = prev.includes(propertyId);
        const next = exists ? prev.filter((id) => id !== propertyId) : [...prev, propertyId];
        localStorage.setItem(storageKey, JSON.stringify(next));
        return next;
      });
    },
    [storageKey]
  );

  const isFavorite = useCallback(
    (propertyId) => favoriteIds.includes(propertyId),
    [favoriteIds]
  );

  return (
    <FavoritesContext.Provider value={{ favoriteIds, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}
