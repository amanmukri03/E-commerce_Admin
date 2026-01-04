import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api.js';

export const loginThunk = createAsyncThunk('auth/login', async ({ email, password }) => {
  // For demo, FakeStore doesn't have auth; keep mock check inline
  const allowed = (email === 'admin@example.com' && password === 'admin123');
  if (!allowed) throw new Error('Invalid credentials');
  const token = btoa(`${email}:${password}`);
  return { token, user: { id: 1, email, name: 'Admin', role: 'admin' } };
});

const initialState = {
  token: localStorage.getItem('token') || null,
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  status: 'idle',
  error: null
};

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null; state.user = null; localStorage.removeItem('token'); localStorage.removeItem('user');
    }
  },
  extraReducers: (b) => {
    b.addCase(loginThunk.pending, (s) => { s.status = 'loading'; s.error = null; })
      .addCase(loginThunk.fulfilled, (s, a) => {
        s.status = 'succeeded'; s.token = a.payload.token; s.user = a.payload.user;
        localStorage.setItem('token', s.token); localStorage.setItem('user', JSON.stringify(s.user));
      })
      .addCase(loginThunk.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; });
  }
});

export const { logout } = slice.actions;
export const selectUser = (s) => s.auth.user;
export default slice.reducer;
