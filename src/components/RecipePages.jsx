import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRecipe } from '../api.js';
import { useRecipes } from '../RecipeContext.jsx';

export default function RecipePages() {
  const { id } = useParams();
  const { favorites, toggleFavorite, select } = useRecipes();
  const [r, setR] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    select(Number(id)); /* keeps the bookmark on this recipe */
    setR(null); setErr('');
    getRecipe(id).then(setR).catch(() => setErr('Recipe not found.'));
  }, [id, select]);

  if (err) return <div className="page solo">{err} <Link to="/">Back to the index</Link></div>;
  if (!r) return <div className="page solo">Opening the page…</div>;

  const isFav = favorites.some((f) => f.id === r.id);
  const steps = r.analyzedInstructions?.[0]?.steps || [];
  const summary = (r.summary || '').replace(/<[^>]+>/g, '');
  return (
    <>
      <div className="page">
        <Link to="/" className="back">← Back to the index</Link>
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
        <ul>{r.extendedIngredients.map((x, i) => <li key={i}>{x.original}</li>)}</ul>
      </div>
      <div className="page">
        <h3>Instructions</h3>
        {steps.length ? <ol>{steps.map((s) => <li key={s.number}>{s.step}</li>)}</ol> : <p>{summary}</p>}
      </div>
    </>
  );
}