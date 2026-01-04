import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import api from '../services/api.js';

const mapFromApi = (p) => ({
  id: p.id,
  name: p.title,
  sku: `FS-${p.id}`,
  price: p.price,
  stock: typeof p?.rating?.count === 'number' ? p.rating.count : 0,
  category: p.category,
});
const mapToApi = (p) => ({
  title: p.name,
  price: Number(p.price),
  category: p.category || 'general',
  description: p.description || '',
});

export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const { data } = await api.get('/products');
  return data.map(mapFromApi);
});
export const addProduct = createAsyncThunk('products/add', async (payload) => {
  const { data } = await api.post('/products', mapToApi(payload));
  return mapFromApi(data);
});
export const updateProduct = createAsyncThunk('products/update', async ({ id, payload }) => {
  const { data } = await api.put(`/products/${id}`, mapToApi(payload));
  return { ...mapFromApi({ ...data, id }), id: Number(id) };
});
export const deleteProduct = createAsyncThunk('products/delete', async (id) => {
  await api.delete(`/products/${id}`);
  return Number(id);
});

const slice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle', error: null, query: '' },
  reducers: { setQuery(state, action) { state.query = action.payload; } },
  extraReducers: (b) => {
    b.addCase(fetchProducts.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchProducts.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
      .addCase(fetchProducts.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; })
      .addCase(addProduct.fulfilled, (s, a) => { s.items.push(a.payload); })
      .addCase(updateProduct.fulfilled, (s, a) => {
        const i = s.items.findIndex((p) => p.id === a.payload.id);
        if (i >= 0) s.items[i] = a.payload;
      })
      .addCase(deleteProduct.fulfilled, (s, a) => { s.items = s.items.filter((p) => p.id !== a.payload); });
  }
});

export const { setQuery } = slice.actions;
export const selectProducts = (s) => s.products.items;
export const selectQuery = (s) => s.products.query;
export const selectFiltered = createSelector([selectProducts, selectQuery], (items, q) =>
  items.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) || p.sku.toLowerCase().includes(q.toLowerCase()))
);
export default slice.reducer;
