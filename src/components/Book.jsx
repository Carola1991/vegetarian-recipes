import { useCallback, useRef, useState } from 'react';
import { Outlet, useNavigate, Link } from 'react-router-dom';
import SearchBar from './SearchBar.jsx';
import Decor from './Decor.jsx';
import Favorites from './Favorites.jsx';
import { useRecipes } from '../RecipeContext.jsx';

export default function Book() {
  const [leaves, setLeaves] = useState(0);
  const [mark, setMark] = useState(null); /* bookmark position when the selected recipe is on the visible index spread */
  const bookRef = useRef(null);
  const navigate = useNavigate();
  const { search, goPage, select } = useRecipes();

  /* flip n pages, then run an optional callback */
  const flip = (n, done) => {
    setLeaves(n);
    setTimeout(() => { setLeaves(0); done?.(); }, 350 + n * 300);
  };
  const openRecipe = (id) => { select(id); flip(3, () => navigate(`/recipe/${id}`)); };
  const turnPage = (p) => { goPage(p); flip(1); };
  const runSearch = (q) => { navigate('/'); search(q); };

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
        <Link to="/" className="logo" onClick={() => search('')}>Grandma's Recipe Book</Link>
        <SearchBar onSearch={runSearch} />
      </header>
      <div className="stage">
        <Decor />
        <div className="cover">
          <section className="book" ref={bookRef}>
            <Outlet context={{ openRecipe, turnPage, markRow }} />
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
