import { BOOKS_BY_GENRE_QUERY } from './queries';

// Rutas relativas: en desarrollo Vite las redirige al backend mock (puerto 4000).
const REST_BASE = '/api';
const GRAPHQL_URL = '/graphql';

export const MAX_BOOKS_PER_GENRE = 10;

async function requestJson(url, options) {
  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error('No se pudo conectar con el servidor.');
  }
  if (!response.ok) {
    throw new Error(`El servidor respondió con error ${response.status}.`);
  }
  return response.json();
}

/** REST: usuarios con sus libros prestados. */
export function getUsersWithLoans() {
  return requestJson(`${REST_BASE}/users`);
}

/** REST: géneros literarios disponibles. */
export function getGenres() {
  return requestJson(`${REST_BASE}/genres`);
}

/** GraphQL: libros de un género (máximo 10) con copias y usuarios que los tienen prestados. */
export async function getBooksByGenre(genre) {
  const json = await requestJson(GRAPHQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: BOOKS_BY_GENRE_QUERY,
      variables: { genre, limit: MAX_BOOKS_PER_GENRE },
    }),
  });
  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }
  return json.data.booksByGenre;
}
