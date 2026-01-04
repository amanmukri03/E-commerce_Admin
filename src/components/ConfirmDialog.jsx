import React from 'react';
export default function ConfirmDialog({ open, title = 'Are you sure?', onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" className="card" style={{ position: 'fixed', inset: 0, margin: 'auto', maxWidth: 360 }}>
      <h3>{title}</h3>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <button onClick={onCancel}>Cancel</button>
        <button onClick={onConfirm}>Confirm</button>
      </div>
    </div>
  );
}
