import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { searchVegetarian } from './api.js';

export const PAGE_SIZE = 20; 
const Ctx = createContext(null);
export const useRecipes = () => useContext(Ctx);

export function RecipeProvider({ children }) {
  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedId, select] = useState(null); /* recipe chosen by the user (the bookmark follows it) */
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('favorites')) || []; } catch { return []; }
  });

  useEffect(() => {
    try { localStorage.setItem('favorites', JSON.stringify(favorites)); } catch { /* storage unavailable */ }
  }, [favorites]);

  const toggleFavorite = useCallback((r) => {
    setFavorites((f) => (f.some((x) => x.id === r.id) ? f.filter((x) => x.id !== r.id) : [...f, { id: r.id, title: r.title }]));
  }, []);

  const search = useCallback(async (q = '', p = 0) => {
    setLoading(true);
    setError('');
    setQuery(q);
    setPage(p);
    try {
      const data = await searchVegetarian(q, PAGE_SIZE, p * PAGE_SIZE);
      setResults(data.results);
      setTotal(data.totalResults);
    } catch {
      setError('Could not load the recipe book. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, []);

  const goPage = useCallback((p) => search(query, p), [query, search]);

  useEffect(() => { search(''); }, [search]);

  return (
    <Ctx.Provider value={{ results, total, query, page, loading, error, search, goPage, selectedId, select, favorites, toggleFavorite }}>
      {children}
    </Ctx.Provider>
  );
}