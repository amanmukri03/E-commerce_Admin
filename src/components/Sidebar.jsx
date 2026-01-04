import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/products', label: 'Products', icon: '📦' },
  { to: '/orders', label: 'Orders', icon: '📋' },
  { to: '/users', label: 'Users', icon: '👥' }
];

export default function Sidebar() {
  const linkStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1rem',
    borderRadius: 12,
    textDecoration: 'none',
    background: isActive ? 'rgba(59,130,246,0.15)' : 'transparent',
    color: isActive ? 'var(--brand)' : 'var(--muted)',
    fontWeight: isActive ? 600 : 500,
    transition: 'all 0.2s ease'
  });
  
  return (
    <aside className="card" aria-label="Sidebar navigation">
      <nav>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} style={linkStyle}>
                <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
