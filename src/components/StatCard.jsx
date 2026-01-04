import React, { memo } from 'react';

const icons = {
  Products: '📦',
  Orders: '📋',
  Revenue: '💰',
  'Low Stock': '⚠️'
};

export default memo(function StatCard({ title, value, hint }) {
  return (
    <div className="card" aria-label={title} style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
        <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {title}
        </div>
        <div style={{ fontSize: '1.5rem', lineHeight: 1 }}>{icons[title] || '📊'}</div>
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1, marginBottom: hint ? '0.25rem' : 0 }}>
        {value}
      </div>
      {hint && (
        <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.5rem' }}>
          {hint}
        </div>
      )}
    </div>
  );
});
