import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api.js';

export const fetchOrders = createAsyncThunk('orders/fetch', async () => {
  // Demo-only: if you later connect orders, replace with a real endpoint
  return [{ id: 1001, number: 'ORD-1001', amount: 3000, status: 'paid', customer: 'Rohit' }];
});

const slice = createSlice({
  name: 'orders',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchOrders.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchOrders.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
      .addCase(fetchOrders.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; });
  }
});

export default slice.reducer;
