import React from 'react';

export default function DataTable({ columns, rows, onEdit, onDelete }) {
  if (rows.length === 0) {
    return (
      <div className="empty-state">
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
        <p>No data available</p>
      </div>
    );
  }

  return (
    <table className="table" role="table">
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c.key} scope="col">
              {c.header}
            </th>
          ))}
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            {columns.map((c) => (
              <td key={c.key}>{c.render ? c.render(r[c.key], r) : r[c.key]}</td>
            ))}
            <td>
              <button onClick={() => onEdit(r.id)} style={{ fontSize: '0.875rem', padding: '0.5rem 0.75rem' }}>
                ✏️ Edit
              </button>
              <button onClick={() => onDelete(r.id)} className="danger" style={{ fontSize: '0.875rem', padding: '0.5rem 0.75rem' }}>
                🗑️ Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
