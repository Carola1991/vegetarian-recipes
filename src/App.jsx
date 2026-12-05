import { Routes, Route } from 'react-router-dom';
import Book from './components/Book.jsx';
import IndexPages from './components/IndexPages.jsx';
import RecipePages from './components/RecipePages.jsx';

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
