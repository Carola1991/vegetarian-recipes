import { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { getRecipe, isCanceled } from '../api.js';
import { useSearch } from '../SearchContext.jsx';
import { useFavorites } from '../FavoritesContext.jsx';

export default function RecipePages() {
  const { id } = useParams();
  const { search } = useLocation();
  const { select } = useSearch();
  const { favorites, toggleFavorite } = useFavorites();
  const [r, setR] = useState(null);
  const [err, setErr] = useState('');
  const back = { pathname: '/', search }; /* returns to the same index page */

  useEffect(() => {
    select(Number(id)); /* keeps the bookmark on this recipe */
    const ctrl = new AbortController();
    setR(null);
    setErr('');
    getRecipe(id, { signal: ctrl.signal })
      .then(setR)
      .catch((e) => { if (!isCanceled(e)) setErr('Recipe not found.'); });
    return () => ctrl.abort(); /* a slow answer for an old recipe is discarded */
  }, [id, select]);

  if (err) return <div className="page solo">{err} <Link to={back}>Back to the index</Link></div>;
  if (!r) return <div className="page solo">Opening the page…</div>;

  const isFav = favorites.some((f) => f.id === r.id);
  const steps = r.analyzedInstructions?.[0]?.steps || [];
  const summary = (r.summary || '').replace(/<[^>]+>/g, '');
  return (
    <>
      <div className="page">
        <Link to={back} className="back">← Back to the index</Link>
        <div className="titlebar">
          <h2>{r.title}</h2>
          <button className={`star${isFav ? ' on' : ''}`} onClick={() => toggleFavorite(r)}
            aria-pressed={isFav} aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}>
            {isFav ? '★' : '☆'}
          </button>
        </div>
        <img src={r.image} alt={r.title} />
        <p className="meta">⏱ {r.readyInMinutes} min · 🍽 {r.servings} servings</p>
        <h3>Ingredients</h3>
        {/* Spoonacular sometimes repeats ingredient ids, so the key includes the position */}
        <ul>{(r.extendedIngredients ?? []).map((x, i) => <li key={`${x.id}-${i}`}>{x.original}</li>)}</ul>
      </div>
      <div className="page">
        <h3>Instructions</h3>
        {steps.length ? <ol>{steps.map((s) => <li key={s.number}>{s.step}</li>)}</ol> : <p>{summary}</p>}
      </div>
    </>
  );
}
