import { useEffect, useState } from 'react';
import { searchVegetarian } from '../api.js';

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState('');
  const [hints, setHints] = useState([]);

  /* suggestions (vegetarian only), debounced by 300 ms while typing */
  useEffect(() => {
    if (text.trim().length < 2) return setHints([]);
    const t = setTimeout(() => {
      searchVegetarian(text.trim(), 6).then((d) => setHints(d.results)).catch(() => setHints([]));
    }, 300);
    return () => clearTimeout(t);
  }, [text]);

  const submit = (e) => {
    e.preventDefault();
    setHints([]);
    onSearch(text.trim());
  };

  const pick = (title) => {
    setHints([]);
    setText(title);
    onSearch(title); /* the index shows and highlights it */
  };

  return (
    <form className="search" onSubmit={submit} role="search">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search a recipe… (e.g. pasta, zucchini)"
        aria-label="Search vegetarian recipes"
      />
      <button type="submit">Search</button>
      {hints.length > 0 && (
        <ul className="hints">
          {hints.map((h) => (
            <li key={h.id}><button type="button" onClick={() => pick(h.title)}>{h.title}</button></li>
          ))}
        </ul>
      )}
    </form>
  );
}