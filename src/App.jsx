import { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Book from './components/Book.jsx';
import IndexPages from './components/IndexPages.jsx';

/* the recipe page is downloaded only when it is needed */
const RecipePages = lazy(() => import('./components/RecipePages.jsx'));

export default function App() {
  return (
    <Routes>
      <Route element={<Book />}>
        <Route index element={<IndexPages />} />
        <Route path="recipe/:id" element={<RecipePages />} />
      </Route>
    </Routes>
  );
}
