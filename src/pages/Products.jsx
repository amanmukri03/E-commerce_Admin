import React, { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import DataTable from '../components/DataTable.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import { deleteProduct, fetchProducts, selectFiltered, setQuery } from '../store/productsSlice.js';

export default function Products() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const status = useSelector((s) => s.products.status);
  const items = useSelector(selectFiltered);
  const query = useSelector((s) => s.products.query);
  const [confirmId, setConfirmId] = useState(null);

  useEffect(() => { if (status === 'idle') dispatch(fetchProducts()); }, [status, dispatch]);

  const onEdit = useCallback((id) => navigate(`/products/${id}`), [navigate]);
  const onDelete = useCallback((id) => setConfirmId(id), []);
  const confirmDelete = useCallback(() => { if (confirmId) dispatch(deleteProduct(confirmId)); setConfirmId(null); }, [confirmId, dispatch]);

  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'sku', header: 'SKU' },
    { key: 'price', header: 'Price', render: (v) => `₹${v}` },
    { key: 'stock', header: 'Stock', render: (v) => <span style={{ fontWeight: v < 5 ? 600 : 'normal', color: v < 5 ? 'var(--danger)' : 'inherit' }}>{v}</span> },
    { key: 'category', header: 'Category' }
  ];

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ margin: 0, fontSize: '1.875rem', fontWeight: 700 }}>Products</h1>
      </div>
      
      <div className="card" style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: '1.5rem' }}>
        <input 
          aria-label="Search products" 
          placeholder="🔍 Search by name or SKU…" 
          value={query} 
          onChange={(e) => dispatch(setQuery(e.target.value))}
          style={{ flex: 1 }}
        />
        <button onClick={() => navigate('/products/new')} className="primary">
          ➕ Add Product
        </button>
      </div>

      {status === 'loading' ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
          <p>Loading…</p>
        </div>
      ) : (
        <DataTable columns={columns} rows={items} onEdit={onEdit} onDelete={onDelete} />
      )}
      <ConfirmDialog open={!!confirmId} title="Delete this product?" onConfirm={confirmDelete} onCancel={() => setConfirmId(null)} />
    </div>
  );
}
