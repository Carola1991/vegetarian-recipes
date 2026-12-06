import { createContext, useCallback, useContext, useMemo } from 'react';
import useLocalStorage from './hooks/useLocalStorage.js';

const Ctx = createContext(null);

export function useFavorites() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useFavorites must be used inside <FavoritesProvider>');
  return ctx;
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('favorites', []);

  const toggleFavorite = useCallback((r) => {
    setFavorites((f) =>
      f.some((x) => x.id === r.id) ? f.filter((x) => x.id !== r.id) : [...f, { id: r.id, title: r.title }]
    );
  }, [setFavorites]);

  const value = useMemo(() => ({ favorites, toggleFavorite }), [favorites, toggleFavorite]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
