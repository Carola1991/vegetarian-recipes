import { useEffect, useRef } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useRecipes, PAGE_SIZE } from '../RecipeContext.jsx';

export default function IndexPages() {
  const { results, total, page, query, loading, error, selectedId } = useRecipes();
  const { openRecipe, turnPage, markRow } = useOutletContext();
  const firstHit = useRef(null);
  const selRow = useRef(null);
  selRow.current = null;

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const isHit = (t) => words.some((w) => t.toLowerCase().includes(w));
  const firstId = results.find((r) => isHit(r.title))?.id;

  /* Scroll the index to the first matching recipe */
  useEffect(() => { firstHit.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [results]);

  /* The red bookmark slides under the page of the selected recipe (back to the centre if it is not on this spread) */
  useEffect(() => {
    markRow(selRow.current);
    return () => markRow(null);
  }, [results, loading, selectedId, markRow]);

  if (loading) return <div className="page solo">Turning the pages…</div>;
  if (error) return <div className="page solo">{error}</div>;
  if (!results.length) return <div className="page solo">No vegetarian recipes found. Try another word.</div>;

  const spreads = Math.min(Math.ceil(total / PAGE_SIZE), 45); /* the API allows offsets up to 900 */
  const half = Math.ceil(results.length / 2);
  const start = page * PAGE_SIZE;

  const list = (items, from) => (
    <ol className="idx" start={from + 1}>
      {items.map((r, i) => (
        <li key={r.id} ref={(el) => {
          if (r.id === firstId) firstHit.current = el;
          if (r.id === selectedId) selRow.current = el;
        }}>
          <button className={`${isHit(r.title) ? 'hit' : ''}${r.id === selectedId ? ' sel' : ''}`} onClick={() => openRecipe(r.id)}>
            <span>{r.title}</span><i /><b>{from + i + 1}</b>
          </button>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <div className="page">
        <h2>Index</h2>
        <p className="sub">
          {query ? `Results for “${query}”` : 'All vegetarian recipes'}: {total} found, pages {page + 1} of {spreads}
        </p>
        {list(results.slice(0, half), start)}
        <footer className="turn">
          {page > 0 && <button onClick={() => turnPage(page - 1)}>← Previous pages</button>}
        </footer>
      </div>
      <div className="page">
        <h2>Index (continued)</h2>
        {list(results.slice(half), start + half)}
        <footer className="turn">
          {page + 1 < spreads && <button onClick={() => turnPage(page + 1)}>Next pages →</button>}
        </footer>
      </div>
    </>
  );
}
