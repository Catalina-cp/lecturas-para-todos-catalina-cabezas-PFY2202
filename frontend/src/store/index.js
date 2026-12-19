import { configureStore } from '@reduxjs/toolkit';
import usersReducer from './usersSlice';
import booksReducer from './booksSlice';

/** Crea un store nuevo (las pruebas crean uno por prueba para no compartir estado). */
export function createAppStore() {
  return configureStore({
    reducer: {
      users: usersReducer,
      books: booksReducer,
    },
  });
}

export const store = createAppStore();
