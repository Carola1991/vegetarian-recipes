import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { FavoritesProvider } from './FavoritesContext.jsx';
import { SearchProvider } from './SearchContext.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <FavoritesProvider>
      <SearchProvider>
        <App />
      </SearchProvider>
    </FavoritesProvider>
  </BrowserRouter>
);
