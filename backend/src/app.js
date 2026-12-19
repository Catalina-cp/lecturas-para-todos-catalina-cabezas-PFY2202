import express from 'express';
import cors from 'cors';
import { createHandler } from 'graphql-http/lib/use/express';
import { schema, rootValue } from './schema.js';
import { getUsersWithLoans, getGenres } from './services.js';

/**
 * Backend mock de "Lecturas para Todos".
 *  - REST:    GET /api/users, GET /api/genres, GET /api/health
 *  - GraphQL: POST /graphql  (queries: genres, booksByGenre)
 * Solo lectura: no hay endpoints de creación, modificación ni eliminación.
 */
export function createApp({ delayMs = Number(process.env.MOCK_DELAY_MS) || 0 } = {}) {
  const app = express();
  app.use(cors());

  if (delayMs > 0) {
    // Simula la latencia de un backend real (útil para mostrar los estados de carga).
    app.use((_req, _res, next) => setTimeout(next, delayMs));
  }

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
  app.get('/api/users', (_req, res) => res.json(getUsersWithLoans()));
  app.get('/api/genres', (_req, res) => res.json(getGenres()));

  app.all('/graphql', createHandler({ schema, rootValue }));

  return app;
}
