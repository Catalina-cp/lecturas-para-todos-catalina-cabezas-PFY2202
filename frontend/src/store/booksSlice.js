import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getGenres, getBooksByGenre } from '../services/api';
import { toErrorMessage } from './errors';

// Géneros (REST).
export const fetchGenres = createAsyncThunk(
  'books/fetchGenres',
  async (_arg, { rejectWithValue }) => {
    try {
      return await getGenres();
    } catch (err) {
      return rejectWithValue(toErrorMessage(err));
    }
  },
  {
    condition: (_arg, { getState }) => getState().books.genres.status !== 'loading',
  },
);

// Libros de un género (GraphQL). El argumento es el nombre del género.
export const fetchBooksByGenre = createAsyncThunk(
  'books/fetchByGenre',
  async (genre, { rejectWithValue }) => {
    try {
      return await getBooksByGenre(genre);
    } catch (err) {
      return rejectWithValue(toErrorMessage(err));
    }
  },
  {
    condition: (genre, { getState }) => getState().books.byGenre[genre]?.status !== 'loading',
  },
);

const booksSlice = createSlice({
  name: 'books',
  initialState: {
    genres: { items: [], status: 'idle', error: null },
    // { [género]: { items, status, error } }
    byGenre: {},
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGenres.pending, (state) => {
        state.genres.status = 'loading';
        state.genres.error = null;
      })
      .addCase(fetchGenres.fulfilled, (state, action) => {
        state.genres.status = 'succeeded';
        state.genres.items = action.payload;
      })
      .addCase(fetchGenres.rejected, (state, action) => {
        state.genres.status = 'failed';
        state.genres.error = action.payload;
      })
      .addCase(fetchBooksByGenre.pending, (state, action) => {
        state.byGenre[action.meta.arg] = { items: [], status: 'loading', error: null };
      })
      .addCase(fetchBooksByGenre.fulfilled, (state, action) => {
        state.byGenre[action.meta.arg] = { items: action.payload, status: 'succeeded', error: null };
      })
      .addCase(fetchBooksByGenre.rejected, (state, action) => {
        state.byGenre[action.meta.arg] = { items: [], status: 'failed', error: action.payload };
      });
  },
});

export default booksSlice.reducer;
