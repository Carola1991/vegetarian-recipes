import { useEffect, useState } from 'react';
import { searchVegetarian, isCanceled } from '../api.js';
import useDebounce from '../hooks/useDebounce.js';
import { useSearch } from '../SearchContext.jsx';

export default function SearchBar({ onSearch }) {
  const { query } = useSearch(); 
  const [text, setText] = useState(query);
  const [open, setOpen] = useState(false); /* suggestions are shown only while the user is typing */
  const [hints, setHints] = useState([]);
  const debounced = useDebounce(text.trim(), 300);

  /* keep the field in sync with the URL (shared link, browser back/forward) */
  useEffect(() => { setText(query); setOpen(false); }, [query]);

  /* vegetarian suggestions */
  useEffect(() => {
    if (!open || debounced.length < 2) { setHints([]); return; }
    const ctrl = new AbortController();
    searchVegetarian(debounced, 6, 0, { signal: ctrl.signal })
      .then((d) => setHints(d.results))
      .catch((e) => { if (!isCanceled(e)) setHints([]); });
    return () => ctrl.abort();
  }, [debounced, open]);

  const submit = (e) => {
    e.preventDefault();
    setOpen(false); 
    onSearch(text.trim());
  };

  const pick = (title) => {
    setOpen(false);
    setText(title);
    onSearch(title); /* the index shows and highlights it */
  };

  return (
    <form className="search" onSubmit={submit} role="search">
      <input
        value={text}
        onChange={(e) => { setText(e.target.value); setOpen(true); }}
        placeholder="Search a recipe… (e.g. pasta, zucchini)"
        aria-label="Search vegetarian recipes"
      />
      <button type="submit">Search</button>
      {open && hints.length > 0 && (
        <ul className="hints">
          {hints.map((h) => (
            <li key={h.id}><button type="button" onClick={() => pick(h.title)}>{h.title}</button></li>
          ))}
        </ul>
      )}
    </form>
  );
}
