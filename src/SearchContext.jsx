import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchVegetarian, isCanceled } from './api.js';

export const PAGE_SIZE = 20; 
const Ctx = createContext(null);

export function useSearch() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useSearch must be used inside <SearchProvider>');
  return ctx;
}

export function SearchProvider({ children }) {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const page = Math.max(0, (Number(params.get('page')) || 1) - 1); /* URL is 1-based */

  const [data, setData] = useState({ results: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, select] = useState(null); /* recipe chosen by the user (the bookmark follows it) */

  /* fetch on every URL change; the cleanup aborts the old request so it cannot overwrite a newer one */
  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setError('');
    searchVegetarian(query, PAGE_SIZE, page * PAGE_SIZE, { signal: ctrl.signal })
      .then((d) => { setData({ results: d.results, total: d.totalResults }); setLoading(false); })
      .catch((e) => {
        if (isCanceled(e)) return;
        setError('Could not load the recipe book. Please try again later.');
        setLoading(false);
      });
    return () => ctrl.abort();
  }, [query, page]);

  const goPage = useCallback((p) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (p > 0) next.set('page', String(p + 1)); else next.delete('page');
      return next;
    });
  }, [setParams]);

  const value = useMemo(
    () => ({ results: data.results, total: data.total, query, page, loading, error, goPage, selectedId, select }),
    [data, query, page, loading, error, goPage, selectedId]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
