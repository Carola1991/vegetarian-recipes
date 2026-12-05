import axios from 'axios';

/* The browser only talks to serverless functions (/api/*): no key here */
const http = axios.create({ baseURL: '/api' });

/* Returns { results, totalResults, offset } (always vegetarian, enforced server-side) */
export const searchVegetarian = (query = '', number = 20, offset = 0) =>
  http.get('/search', { params: { query, number, offset } }).then((r) => r.data);

export const getRecipe = (id) =>
  http.get('/recipe', { params: { id } }).then((r) => r.data);
