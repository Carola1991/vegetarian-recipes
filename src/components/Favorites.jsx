import { useState } from 'react';
import { useFavorites } from '../FavoritesContext.jsx';

/* Pot-with-lid button (bottom right): shows how many favourites there are and lists them */
export default function Favorites({ onOpen }) {
  const { favorites, toggleFavorite } = useFavorites();
  const [open, setOpen] = useState(false);

  return (
    <aside className="favs">
      {open && (
        <div className="favs-panel">
          <h3>My favourites</h3>
          {favorites.length === 0 ? (
            <p>Tap the ★ on a recipe to save it here.</p>
          ) : (
            <ul>
              {favorites.map((f) => (
                <li key={f.id}>
                  <button onClick={() => { setOpen(false); onOpen(f.id); }}>{f.title}</button>
                  <button className="x" onClick={() => toggleFavorite(f)} aria-label={`Remove ${f.title}`}>✕</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      <button className="pot" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        aria-label={`Favourite recipes: ${favorites.length}`}>
        <svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
          <circle cx="32" cy="9" r="4.5" fill="#7a2f1b" />
          <path d="M10 30a22 17 0 0 1 44 0z" fill="#e0483a" />
          <rect x="6" y="30" width="52" height="5" rx="2.5" fill="#b8321f" />
          <path d="M12 37h40v14a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z" fill="#4f9d3f" />
          <rect x="1" y="39" width="12" height="5" rx="2.5" fill="#2f6b26" />
          <rect x="51" y="39" width="12" height="5" rx="2.5" fill="#2f6b26" />
        </svg>
        <span className="badge">{favorites.length}</span>
      </button>
    </aside>
  );
}
