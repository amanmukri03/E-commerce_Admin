import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { addProduct, fetchProducts, selectProducts, updateProduct } from '../store/productsSlice.js';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2),
  sku: z.string().min(2),
  price: z.coerce.number().min(0),
  stock: z.coerce.number().int().min(0),
  category: z.string().min(2)
});

export default function ProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectProducts);

  const current = useMemo(() => items.find((p) => String(p.id) === String(id)), [items, id]);
  const [form, setForm] = useState(current || { name: '', sku: '', price: 0, stock: 0, category: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => { if (!items.length) dispatch(fetchProducts()); }, [items.length, dispatch]);
  useEffect(() => { if (current) setForm(current); }, [current]);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const eobj = {}; parsed.error.issues.forEach((i) => (eobj[i.path[0]] = i.message));
      setErrors(eobj); return;
    }
    if (isEdit) dispatch(updateProduct({ id, payload: parsed.data }));
    else dispatch(addProduct(parsed.data));
    navigate('/products');
  };

  return (
    <div className="container">
      <form className="card" onSubmit={onSubmit}>
        <h2>{isEdit ? '✏️ Edit' : '➕ New'} Product</h2>
        <label>
          <span>Name</span>
          <div>
            <input name="name" value={form.name} onChange={onChange} required placeholder="Product name" />
            {errors.name && <span style={{ color: 'var(--danger)', fontSize: '0.875rem', display: 'block', marginTop: '0.25rem' }}>{errors.name}</span>}
          </div>
        </label>
        <label>
          <span>SKU</span>
          <div>
            <input name="sku" value={form.sku} onChange={onChange} required placeholder="Product SKU" />
            {errors.sku && <span style={{ color: 'var(--danger)', fontSize: '0.875rem', display: 'block', marginTop: '0.25rem' }}>{errors.sku}</span>}
          </div>
        </label>
        <label>
          <span>Price</span>
          <div>
            <input name="price" type="number" value={form.price} onChange={onChange} min="0" step="0.01" required placeholder="0.00" />
            {errors.price && <span style={{ color: 'var(--danger)', fontSize: '0.875rem', display: 'block', marginTop: '0.25rem' }}>{errors.price}</span>}
          </div>
        </label>
        <label>
          <span>Stock</span>
          <div>
            <input name="stock" type="number" value={form.stock} onChange={onChange} min="0" required placeholder="0" disabled={isEdit} />
            {errors.stock && <span style={{ color: 'var(--danger)', fontSize: '0.875rem', display: 'block', marginTop: '0.25rem' }}>{errors.stock}</span>}
          </div>
        </label>
        <label>
          <span>Category</span>
          <div>
            <input name="category" value={form.category} onChange={onChange} required placeholder="Product category" />
            {errors.category && <span style={{ color: 'var(--danger)', fontSize: '0.875rem', display: 'block', marginTop: '0.25rem' }}>{errors.category}</span>}
          </div>
        </label>
        <div style={{ display: 'flex', gap: 12, marginTop: '1.5rem' }}>
          <button type="submit" className="primary">💾 Save</button>
          <button type="button" onClick={() => navigate(-1)}>❌ Cancel</button>
        </div>
      </form>
    </div>
  );
}
