import { Suspense, useCallback, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate, Link } from 'react-router-dom';
import SearchBar from './SearchBar.jsx';
import Decor from './Decor.jsx';
import Favorites from './Favorites.jsx';
import ErrorBoundary from './ErrorBoundary.jsx';
import useFlip from '../hooks/useFlip.js';
import { useSearch } from '../SearchContext.jsx';

export default function Book() {
  const [mark, setMark] = useState(null); 
  const bookRef = useRef(null);
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const { goPage, select } = useSearch();
  const [leaves, flip] = useFlip();

  /* the search string travels with the recipe URL, so "back" returns to the same index page */
  const openRecipe = (id) => { select(id); flip(3, () => navigate(`/recipe/${id}${search}`)); };
  const turnPage = (p) => { goPage(p); flip(1); };
  const runSearch = (q) => navigate({ pathname: '/', search: q ? `?${new URLSearchParams({ q })}` : '' });

  /* the bookmark slides under the page that holds the selected recipe */
  const markRow = useCallback((el) => {
    const page = el?.closest('.page');
    if (!page || !bookRef.current) return setMark(null);
    const b = bookRef.current.getBoundingClientRect();
    const p = page.getBoundingClientRect();
    setMark({ left: p.left - b.left + p.width / 2 - 11 });
  }, []);

  return (
    <main className="desk">
      <header className="top">
        <Link to="/" className="logo">Grandma's Recipe Book</Link>
        <SearchBar onSearch={runSearch} />
      </header>
      <div className="stage">
        <Decor />
        <div className="cover">
          <section className="book" ref={bookRef}>
            <ErrorBoundary key={pathname}>
              <Suspense fallback={<div className="page solo">Opening the page…</div>}>
                <Outlet context={{ openRecipe, turnPage, markRow }} />
              </Suspense>
            </ErrorBoundary>
            <div className="ribbon" style={mark || undefined} aria-hidden="true" />
            {leaves > 0 && (
              <div className="leaves" aria-hidden="true">
                {Array.from({ length: leaves }, (_, i) => (
                  <div key={i} className="leaf" style={{ animationDelay: `${i * 0.3}s` }} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
      <Favorites onOpen={openRecipe} />
    </main>
  );
}