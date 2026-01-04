import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import StatCard from '../components/StatCard.jsx';

export default function Dashboard() {
  const products = useSelector((s) => s.products.items);
  const orders = useSelector((s) => s.orders.items);
  const revenue = useMemo(() => orders.reduce((sum, o) => sum + (o.amount || 0), 0), [orders]);

  return (
    <div className="container">
      <h1 style={{ marginBottom: '1.5rem', fontSize: '1.875rem', fontWeight: 700 }}>Dashboard</h1>
      <div className="grid" style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
        <StatCard title="Products" value={products.length} />
        <StatCard title="Orders" value={orders.length} />
        <StatCard title="Revenue" value={`₹${revenue.toLocaleString()}`} />
        <StatCard title="Low Stock" value={products.filter((p) => p.stock < 5).length} hint="&lt; 5 units" />
      </div>
    </div>
  );
}
