import React from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import useAuth from '../hooks/useAuth.js';

export default function Header() {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();
  return (
    <header className="card" role="banner" style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <strong style={{ fontSize: '1.125rem' }}>E-Commerce Admin</strong>
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <button onClick={toggle} aria-label="Toggle theme" style={{ fontSize: '1.25rem' }}>
          {theme === 'dark' ? '🌙' : '☀️'}
        </button>
        {user && (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '0.5rem 0.75rem', background: 'var(--brand-50)', borderRadius: '0.5rem' }}>
            <span style={{ fontSize: '1.25rem' }}>👤</span>
            <span aria-live="polite" style={{ fontWeight: 500 }}>{user.name}</span>
          </div>
        )}
        {user && (
          <button onClick={logout} className="danger" style={{ fontSize: '0.875rem' }}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
}
