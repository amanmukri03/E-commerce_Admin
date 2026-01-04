import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../store/usersSlice.js';

const getRoleBadge = (role) => {
  const badges = {
    admin: { class: 'badge-danger', label: 'Admin' },
    user: { class: 'badge-muted', label: 'User' },
    manager: { class: 'badge-warning', label: 'Manager' }
  };
  const badge = badges[role?.toLowerCase()] || { class: 'badge-muted', label: role || 'User' };
  return <span className={badge.class}>{badge.label}</span>;
};

export default function Users() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.users);
  useEffect(() => { if (status === 'idle') dispatch(fetchUsers()); }, [status, dispatch]);
  
  return (
    <div className="container">
      <h1 style={{ marginBottom: '1.5rem', fontSize: '1.875rem', fontWeight: 700 }}>Users</h1>
      {status === 'loading' ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
          <p>Loading…</p>
        </div>
      ) : items.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
          <p>No users found</p>
        </div>
      ) : (
        <table className="table" role="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {items.map((u) => (
              <tr key={u.id}>
                <td style={{ fontWeight: 500 }}>{u.name}</td>
                <td>{u.email}</td>
                <td>{getRoleBadge(u.role)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
