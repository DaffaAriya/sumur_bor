import React from 'react';

const statusConfig = {
  pending: {
    label: 'Pending',
    className: 'bg-amber-100 text-amber-800',
  },
  diproses: {
    label: 'Diproses',
    className: 'bg-blue-100 text-blue-800',
  },
  selesai: {
    label: 'Selesai',
    className: 'bg-green-100 text-green-800',
  },
  dibatalkan: {
    label: 'Dibatalkan',
    className: 'bg-red-100 text-red-800',
  },
};

export default function StatusBadge({ status }) {
  const config = statusConfig[status] || {
    label: status,
    className: 'bg-slate-100 text-slate-800',
  };

  return (
    <span className={`badge ${config.className}`}>
      {config.label}
    </span>
  );
}
