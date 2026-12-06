import axios from 'axios';

/* The browser only talks to our own serverless functions (/api/*): no key here */
const http = axios.create({ baseURL: '/api' });

export const isCanceled = axios.isCancel; // true when a request was aborted on purpose

/* `options` can carry { signal } to cancel the request with an AbortController */
export const searchVegetarian = (query = '', number = 20, offset = 0, options = {}) =>
  http.get('/search', { params: { query, number, offset }, ...options }).then((r) => r.data);

export const getRecipe = (id, options = {}) =>
  http.get('/recipe', { params: { id }, ...options }).then((r) => r.data);