import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders } from '../store/ordersSlice.js';

const getStatusBadge = (status) => {
  const badges = {
    paid: { class: 'badge-success', label: 'Paid' },
    pending: { class: 'badge-warning', label: 'Pending' },
    cancelled: { class: 'badge-danger', label: 'Cancelled' }
  };
  const badge = badges[status.toLowerCase()] || { class: 'badge-muted', label: status };
  return <span className={badge.class}>{badge.label}</span>;
};

export default function Orders() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.orders);
  useEffect(() => { if (status === 'idle') dispatch(fetchOrders()); }, [status, dispatch]);
  
  return (
    <div className="container">
      <h1 style={{ marginBottom: '1.5rem', fontSize: '1.875rem', fontWeight: 700 }}>Orders</h1>
      {status === 'loading' ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
          <p>Loading…</p>
        </div>
      ) : items.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
          <p>No orders found</p>
        </div>
      ) : (
        <table className="table" role="table">
          <thead>
            <tr>
              <th>Order Number</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((o) => (
              <tr key={o.id}>
                <td style={{ fontWeight: 600 }}>{o.number}</td>
                <td>{o.customer}</td>
                <td style={{ fontWeight: 600 }}>₹{o.amount?.toLocaleString()}</td>
                <td>{getStatusBadge(o.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
