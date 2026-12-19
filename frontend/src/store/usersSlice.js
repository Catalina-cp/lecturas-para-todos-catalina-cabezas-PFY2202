import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getUsersWithLoans } from '../services/api';
import { toErrorMessage } from './errors';

// Estado: usuarios con sus préstamos (REST).
// status: 'idle' (sin pedir) | 'loading' | 'succeeded' | 'failed'
export const fetchUsers = createAsyncThunk(
  'users/fetch',
  async (_arg, { rejectWithValue }) => {
    try {
      return await getUsersWithLoans();
    } catch (err) {
      return rejectWithValue(toErrorMessage(err));
    }
  },
  {
    // Evita pedir dos veces lo mismo si ya hay una petición en curso.
    condition: (_arg, { getState }) => getState().users.status !== 'loading',
  },
);

const usersSlice = createSlice({
  name: 'users',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export default usersSlice.reducer;
